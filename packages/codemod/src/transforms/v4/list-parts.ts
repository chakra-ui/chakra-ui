import { Node, SyntaxKind } from "ts-morph"
import type { JsxElement, SourceFile } from "ts-morph"
import type { Transform } from "../../transform"

const COMPONENTS = ["Menu", "Select", "Combobox", "Listbox"]

const OUTSIDE_PARTS = /\.(Input|Empty|Arrow|ClearTrigger|Control)$/

const LIST_PROPS =
  /^(ref|p|px|py|padding|gap|display|flexDirection|gridTemplateColumns|divideY|scrollPadding|overflow[XY]?)$/

function getComponents(sourceFile: SourceFile) {
  const parts = new Set<string>()
  const flat = new Map<string, string>()
  for (const decl of sourceFile.getImportDeclarations()) {
    if (decl.getModuleSpecifierValue() !== "@chakra-ui/react") continue
    for (const named of decl.getNamedImports()) {
      const name = named.getName()
      const local = named.getAliasNode()?.getText() ?? name
      if (COMPONENTS.includes(name)) parts.add(local)
      if (COMPONENTS.some((c) => name === `${c}Content`)) flat.set(local, name)
    }
  }
  return { parts, flat }
}

const getTag = (node: Node) => {
  if (Node.isJsxElement(node))
    return node.getOpeningElement().getTagNameNode().getText()
  if (Node.isJsxSelfClosingElement(node)) return node.getTagNameNode().getText()
  return ""
}

function isOutside(node: Node) {
  if (OUTSIDE_PARTS.test(getTag(node))) return true
  const tags = [
    ...node.getDescendantsOfKind(SyntaxKind.JsxElement),
    ...node.getDescendantsOfKind(SyntaxKind.JsxSelfClosingElement),
  ].map(getTag)
  return (
    tags.some((tag) => OUTSIDE_PARTS.test(tag)) &&
    !tags.some((tag) => tag.endsWith(".Item"))
  )
}

const transform: Transform = (sourceFile, ctx) => {
  const { parts, flat } = getComponents(sourceFile)

  for (const [local, name] of flat) {
    ctx.report({
      level: "warn",
      message: `\`${local}\` now needs its items inside \`${name.replace("Content", "List")}\`.`,
      action:
        "Wrap the items by hand; only the dot syntax is migrated for you.",
    })
  }

  const getNamespace = (el: JsxElement) => {
    const [namespace, part, ...rest] = getTag(el).split(".")
    if (part !== "Content" || rest.length > 0 || !parts.has(namespace)) return
    return namespace
  }

  const needsList = (el: JsxElement) => {
    const namespace = getNamespace(el)
    if (!namespace) return false
    const list = `${namespace}.List`
    if (el.getJsxChildren().some((child) => getTag(child) === list))
      return false
    return !el
      .getDescendantsOfKind(SyntaxKind.JsxElement)
      .some(
        (child) =>
          getTag(child) === list &&
          child.getFirstAncestor(
            (a) => Node.isJsxElement(a) && getNamespace(a) === namespace,
          ) === el,
      )
  }

  const skipped = new Set<number>()

  for (;;) {
    const content = sourceFile
      .getDescendantsOfKind(SyntaxKind.JsxElement)
      .reverse()
      .find((el) => needsList(el) && !skipped.has(el.getStart()))
    if (!content) return

    const children = content
      .getJsxChildren()
      .filter((child) => !(Node.isJsxText(child) && !child.getText().trim()))

    let start = 0
    let end = children.length
    while (start < end && isOutside(children[start])) start++
    while (end > start && isOutside(children[end - 1])) end--

    if (start === end) {
      skipped.add(content.getStart())
      continue
    }

    const tag = getTag(content)
    const listTag = tag.replace(/Content$/, "List")
    const moved = content
      .getOpeningElement()
      .getAttributes()
      .filter(Node.isJsxAttribute)
      .map((attr) => attr.getNameNode().getText())
      .filter((name) => LIST_PROPS.test(name))

    if (moved.length > 0) {
      ctx.report({
        level: "warn",
        line: content.getStartLineNumber(),
        message: `\`${listTag}\` is now the scrolling element, but \`${tag}\` sets \`${moved.join("`, `")}\`.`,
        action: `Move them to \`${listTag}\` if they were meant for the items.`,
      })
    }

    const text = sourceFile.getFullText()
    const from = children[start].getStart()
    const to = children[end - 1].getEnd()
    const before = text.slice(content.getStart(), from)
    const after = text.slice(to, content.getEnd())
    content.replaceWithText(
      `${before}<${listTag}>${text.slice(from, to)}</${listTag}>${after}`,
    )
  }
}

export default transform
