import { Node } from "ts-morph"
import type {
  CallExpression,
  JsxOpeningElement,
  JsxSelfClosingElement,
  ObjectLiteralExpression,
  SourceFile,
} from "ts-morph"
import type { Transform } from "../../transform"

type JsxOpening = JsxOpeningElement | JsxSelfClosingElement

function getImports(sourceFile: SourceFile) {
  const imports = new Map<string, string>()
  for (const decl of sourceFile.getImportDeclarations()) {
    if (!/^@chakra-ui\/react(\/|$)/.test(decl.getModuleSpecifierValue()))
      continue
    for (const named of decl.getNamedImports()) {
      imports.set(
        named.getAliasNode()?.getText() ?? named.getName(),
        named.getName(),
      )
    }
  }
  return imports
}

function getNumber(node: Node | undefined): number | undefined {
  if (Node.isJsxExpression(node)) return getNumber(node.getExpression())
  const text = node?.getText().replace(/^["']|["']$/g, "")
  return text?.trim() ? Number(text) : NaN
}

/** v3 started halfway between `min` and `max`. */
function getMidpoint(get: (name: string) => Node | undefined | false) {
  const read = (name: string, fallback: number) => {
    const node = get(name)
    return node === false ? fallback : getNumber(node)!
  }
  const min = read("min", 0)
  const max = read("max", 100)
  const value = min + (max - min) / 2
  return Number.isNaN(value) ? undefined : value
}

function getArrayLength(call: CallExpression): string | undefined {
  const callee = call.getExpression()
  if (!Node.isPropertyAccessExpression(callee)) return
  const source = callee.getExpression()

  if (callee.getName() === "map") {
    if (Node.isArrayLiteralExpression(source)) {
      const items = source.getElements()
      if (!items.some(Node.isSpreadElement)) return String(items.length)
    }
    return Node.isCallExpression(source) ? getArrayLength(source) : undefined
  }

  if (callee.getText() !== "Array.from") return
  const options = call.getArguments()[0]
  if (!Node.isObjectLiteralExpression(options)) return
  const length = options.getProperty("length")
  if (Node.isShorthandPropertyAssignment(length)) return "length"
  if (Node.isPropertyAssignment(length))
    return length.getInitializer()?.getText()
}

/** The JSX a loop returns, unless it can skip an item. */
function getLoopBody(call: CallExpression) {
  const fn = call.getArguments().at(-1)
  if (!Node.isArrowFunction(fn) && !Node.isFunctionExpression(fn)) return
  let body: Node | undefined = fn.getBody()
  if (Node.isBlock(body)) {
    const [statement, ...rest] = body.getStatements()
    if (rest.length > 0 || !Node.isReturnStatement(statement)) return
    body = statement.getExpression()
  }
  return Node.isParenthesizedExpression(body) ? body.getExpression() : body
}

/** The number of inputs rendered, or `undefined` when the code can't tell. */
function getInputCount(
  node: Node,
  getName: (tag: string) => string | undefined,
): string | undefined {
  if (Node.isJsxText(node)) return "0"

  if (Node.isJsxExpression(node)) {
    const expression = node.getExpression()
    if (!expression || Node.isStringLiteral(expression)) return "0"
    if (!Node.isCallExpression(expression)) return
    const body = getLoopBody(expression)
    if (!body || getInputCount(body, getName) !== "1") return
    return getArrayLength(expression)
  }

  if (!Node.isJsxFragment(node)) {
    const opening = Node.isJsxElement(node) ? node.getOpeningElement() : node
    if (
      !Node.isJsxOpeningElement(opening) &&
      !Node.isJsxSelfClosingElement(opening)
    )
      return
    const tag = opening.getTagNameNode().getText()
    const name = getName(tag)
    if (name === "PinInputInput") return "1"
    if (!name && !/^[a-z][^.]*$/.test(tag)) return
  }

  const children =
    Node.isJsxElement(node) || Node.isJsxFragment(node)
      ? node.getJsxChildren()
      : []
  const counts = children
    .map((child) => getInputCount(child, getName))
    .filter((count) => count !== "0")
  if (counts.length < 2) return counts.length ? counts[0] : "0"
  const total = counts.reduce((sum, count) => sum + Number(count), 0)
  return Number.isNaN(total) ? undefined : String(total)
}

const transform: Transform = (sourceFile, ctx) => {
  const imports = getImports(sourceFile)
  if (imports.size === 0) return

  const getName = (tag: string) => {
    const [local, ...parts] = tag.split(".")
    const name = imports.get(local)
    return name && `${name}${parts.join("")}`
  }

  const migrateProgress = (node: JsxOpening) => {
    if (node.getAttribute("value") || node.getAttribute("defaultValue")) return
    if (node.getAttributes().some(Node.isJsxSpreadAttribute))
      return warnProgress(node)
    const value = getMidpoint((name) => {
      const attr = node.getAttribute(name)
      return Node.isJsxAttribute(attr) && attr.getInitializer()
    })
    if (value === undefined) return warnProgress(node)
    node.insertAttribute(0, { name: "value", initializer: `{${value}}` })
  }

  const warnProgress = (node: Node) =>
    ctx.report({
      level: "warn",
      line: node.getStartLineNumber(),
      message: "Progress no longer starts halfway between `min` and `max`.",
      action: "Pass a `value`.",
    })

  const warnPinInput = (node: Node) =>
    ctx.report({
      level: "warn",
      line: node.getStartLineNumber(),
      message: "PinInput now throws without a `count`.",
      action: "Pass the number of inputs you render as `count`.",
    })

  const migrateHook = (node: CallExpression, hook: string) => {
    const options = node.getArguments()[0] as
      | ObjectLiteralExpression
      | undefined
    if (options && !Node.isObjectLiteralExpression(options)) return

    if (hook === "usePinInput") {
      if (!options?.getProperty("count")) warnPinInput(node)
      return
    }

    if (options?.getProperty("value") || options?.getProperty("defaultValue"))
      return
    if (options?.getProperties().some(Node.isSpreadAssignment))
      return warnProgress(node)
    const value = getMidpoint((name) => {
      const prop = options?.getProperty(name)
      if (!prop) return false
      return Node.isPropertyAssignment(prop) ? prop.getInitializer() : undefined
    })
    if (value === undefined) return warnProgress(node)
    if (options)
      options.replaceWithText(
        options.getText().replace("{", `{ value: ${value},`),
      )
    else node.addArgument(`{ value: ${value} }`)
  }

  for (const node of sourceFile.getDescendants()) {
    if (node.wasForgotten()) continue

    if (Node.isCallExpression(node)) {
      const hook = imports.get(node.getExpression().getText())
      if (hook === "usePinInput" || hook === "useProgress")
        migrateHook(node, hook)
      continue
    }

    if (!Node.isJsxOpeningElement(node) && !Node.isJsxSelfClosingElement(node))
      continue

    const name = getName(node.getTagNameNode().getText())
    if (name === "ProgressRoot" || name === "ProgressCircleRoot")
      migrateProgress(node)

    if (name === "PinInputRoot" && !node.getAttribute("count")) {
      const count = getInputCount(node.getParentOrThrow(), getName)
      if (Node.isJsxOpeningElement(node) && count && count !== "0")
        node.insertAttribute(0, { name: "count", initializer: `{${count}}` })
      else warnPinInput(node)
    }
  }
}

export default transform
