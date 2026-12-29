import { Node, SyntaxKind } from "ts-morph"
import type { ObjectLiteralExpression, SourceFile } from "ts-morph"
import type { Transform } from "../../transform"

interface Prop {
  node: Node
  /** `undefined` for a prop without a value, such as `allowHalf`. */
  value: Node | undefined
  set(name: string, value: string): void
  remove(): void
  add(name: string, value: string): void
  warn(message: string, action: string): void
}

type Migrate = (prop: Prop, get: (name: string) => Prop | undefined) => void

const isTrue = (node: Node | undefined) => !node || Node.isTrueLiteral(node)

function invert(node: Node | undefined) {
  if (isTrue(node)) return "false"
  if (Node.isFalseLiteral(node)) return "true"
  const text = node!.getText()
  const isSimple =
    Node.isIdentifier(node) ||
    Node.isPropertyAccessExpression(node) ||
    Node.isCallExpression(node)
  return isSimple ? `!${text}` : `!(${text})`
}

/** Whether it can't be `undefined`, which leaves a prop uncontrolled. */
function isBoolean(node: Node | undefined): boolean {
  if (isTrue(node) || Node.isFalseLiteral(node)) return true
  if (Node.isPrefixUnaryExpression(node)) return node.getText().startsWith("!")
  if (Node.isBinaryExpression(node))
    return /^([<>]=?|[!=]==?)$/.test(node.getOperatorToken().getText())
  if (!Node.isIdentifier(node)) return false
  return node.getDefinitionNodes().some((definition) =>
    /^useState(<boolean>)?\((true|false)\)$/.test(
      definition
        .getFirstAncestorByKind(SyntaxKind.VariableDeclaration)
        ?.getInitializer()
        ?.getText()
        .replace(/^React\./, "") ?? "",
    ),
  )
}

/** v3 read `"5"` as 5% when the format is a percentage. */
function getScale(formatOptions: Prop | undefined) {
  if (!formatOptions) return 1
  const { value } = formatOptions
  if (!Node.isObjectLiteralExpression(value)) return
  const style = value
    .getProperties()
    .find(
      (prop) =>
        Node.isPropertyAssignment(prop) &&
        /^["']?style["']?$/.test(prop.getName()),
    )
  if (!style)
    return value.getProperties().every(Node.isPropertyAssignment)
      ? 1
      : undefined
  if (!Node.isPropertyAssignment(style)) return
  const text = style.getInitializer()
  if (!Node.isStringLiteral(text)) return
  return text.getLiteralValue() === "percent" ? 100 : 1
}

/** `String(count)`, `count.toString()` and `${count}` back to `count`. */
function unwrapString(node: Node | undefined) {
  const [, name] =
    node
      ?.getText()
      .match(/^(?:String\((\w+)\)|(\w+)\.toString\(\)|`\$\{(\w+)\}`)$/)
      ?.filter((match, index) => index === 0 || match) ?? []
  return name
}

const numberValue =
  (name: string): Migrate =>
  (prop, get) => {
    const { value } = prop
    if (
      Node.isNumericLiteral(value) ||
      Node.isPrefixUnaryExpression(value) ||
      Node.isNullLiteral(value) ||
      value?.getText() === "undefined"
    )
      return

    const scale = getScale(get("formatOptions"))
    if (
      scale &&
      (Node.isStringLiteral(value) ||
        Node.isNoSubstitutionTemplateLiteral(value))
    ) {
      const text = value.getLiteralValue().trim()
      const number = Number(text)
      if (!text) return prop.set(name, "null")
      if (!Number.isNaN(number))
        return prop.set(name, `${Number((number / scale).toPrecision(12))}`)
    }

    const unwrapped = scale === 1 && unwrapString(value)
    if (unwrapped) return prop.set(name, unwrapped)

    prop.warn(
      `NumberInput's \`${name}\` is now a number, or \`null\` when empty.`,
      "Pass a number instead of a string.",
    )
  }

const perThumb =
  (name: string): Migrate =>
  ({ value, set, warn }) => {
    const items = Node.isArrayLiteralExpression(value) && value.getElements()
    if (!items || items.some(Node.isSpreadElement))
      return warn(
        `Slider's labels moved to \`${name}\`.`,
        `Pass a function that returns the label of each thumb, as in \`({ index }) => labels[index]\`.`,
      )
    if (items.length === 1) set(name, `() => ${items[0].getText()}`)
    else set(name, `({ index }) => ${value!.getText()}[index]`)
  }

/** Whether the handler already reads `pressed` from its first argument. */
function readsPressed(node: Node | undefined) {
  if (!Node.isArrowFunction(node) && !Node.isFunctionExpression(node))
    return false
  const param = node.getParameters()[0]?.getNameNode()
  if (Node.isObjectBindingPattern(param))
    return param
      .getElements()
      .some(
        (el) =>
          (el.getPropertyNameNode() ?? el.getNameNode()).getText() ===
          "pressed",
      )
  return (
    !param ||
    node
      .getBody()
      .getDescendants()
      .some((child) => child.getText() === `${param.getText()}.pressed`)
  )
}

const removed =
  (message: string, action: string): Migrate =>
  (prop) =>
    prop.warn(message, action)

/** A prop without a replacement, which is safe to drop at its v3 default. */
const dropped =
  (byDefault: boolean, message: string, action: string): Migrate =>
  (prop) => {
    const { value } = prop
    if (byDefault ? isTrue(value) : Node.isFalseLiteral(value)) prop.remove()
    else prop.warn(message, action)
  }

const composite = (action: string) =>
  dropped(true, "`composite` was removed.", action)

const numberCallback = removed(
  "NumberInput now reports `value` as a number, or `null` when empty.",
  "Use `value` in place of `valueAsNumber`, and `formattedValue` for the text.",
)

const PROPS: Record<string, Record<string, Migrate>> = {
  Carousel: {
    onAutoplayStatusChange: removed(
      "`onAutoplayStatusChange` was removed.",
      "Use `onPlayingChange`, which gets `{ playing }`.",
    ),
  },
  ColorPicker: {
    openAutoFocus: (prop, get) => {
      if (isTrue(prop.value)) prop.remove()
      else if (Node.isFalseLiteral(prop.value)) {
        get("initialFocusEl")?.remove()
        prop.set("initialFocusEl", "false")
      } else
        prop.warn(
          "`openAutoFocus` was removed.",
          "Pass `initialFocusEl={false}` to leave the focus where it is.",
        )
    },
  },
  FileUpload: {
    maxFiles: ({ value, add }, get) => {
      const directory = get("directory")
      if (!value || get("multiple") || (directory && isTrue(directory.value)))
        return
      const text = value.getText()
      if (Node.isNumericLiteral(value)) {
        if (value.getLiteralValue() > 1) add("multiple", "true")
      } else if (/^[A-Z][A-Z_\d]*$/.test(text)) add("multiple", `${text} > 1`)
      else add("multiple", `(${text} ?? 1) > 1`)
    },
    preventDocumentDrop: ({ value, set, remove }) => {
      if (isTrue(value)) remove()
      else if (Node.isFalseLiteral(value)) set("pageDropBehavior", '"allow"')
      else
        set(
          "pageDropBehavior",
          `(${value!.getText()}) === false ? "allow" : "prevent"`,
        )
    },
  },
  Menu: { composite: composite("It has no replacement.") },
  PinInput: {
    blurOnComplete: dropped(
      false,
      "`blurOnComplete` was removed.",
      "Blur the input in `onValueComplete`.",
    ),
    selectOnFocus: ({ value, remove, warn }) => {
      if (isTrue(value) || Node.isFalseLiteral(value)) remove()
      else
        warn(
          "`selectOnFocus` was removed.",
          "Remove it. The text is always selected on focus.",
        )
    },
  },
  Select: { composite: composite("It has no replacement.") },
  Tabs: {
    composite: ({ value, set, remove }) => {
      if (isTrue(value)) remove()
      else if (Node.isFalseLiteral(value)) set("virtualFocus", "true")
      else set("virtualFocus", `(${value!.getText()}) === false`)
    },
  },
  Tooltip: {
    "aria-label": removed(
      "`aria-label` moved from `Tooltip.Root`.",
      "Set it on `Tooltip.Content`.",
    ),
  },
  Tour: {
    stepId: removed(
      "`stepId` was removed.",
      "Call `tour.start(stepId)` to open the tour at a step.",
    ),
  },
  NumberInput: {
    value: numberValue("value"),
    defaultValue: numberValue("defaultValue"),
    onValueChange: numberCallback,
    onValueCommit: numberCallback,
    allowOverflow: ({ value, set, remove }, get) => {
      if (get("clampValueOnBlur")) remove()
      else set("allowOutOfRange", value?.getText() ?? "true")
    },
    clampValueOnBlur: ({ value, set, remove }, get) => {
      if (isTrue(value) || get("allowOutOfRange")) remove()
      else if (Node.isFalseLiteral(value)) set("allowOutOfRange", "true")
      else set("allowOutOfRange", `(${value!.getText()}) === false`)
    },
  },
  RatingGroup: {
    allowHalf: ({ value, set, remove }) => {
      if (isTrue(value)) set("step", "0.5")
      else if (Node.isFalseLiteral(value)) remove()
      else set("step", `${invert(value).slice(1)} ? 0.5 : 1`)
    },
  },
  Combobox: {
    composite: composite("Use `inline` for a list that is always open."),
    alwaysSubmitOnEnter: dropped(
      false,
      "`alwaysSubmitOnEnter` was removed.",
      "Submit the form yourself when Enter is pressed.",
    ),
    disableLayer: dropped(
      false,
      "`disableLayer` was removed.",
      "Use `inline` for a list that is always open.",
    ),
    inputBehavior: ({ value, set, remove, warn }) => {
      const behavior = Node.isStringLiteral(value) && value.getLiteralValue()
      if (behavior === "autohighlight") set("autoHighlight", "true")
      else if (behavior === "none") remove()
      else
        warn(
          "`inputBehavior` was removed.",
          "Use `autoHighlight`. Inline autocomplete has no replacement.",
        )
    },
  },
  Marquee: {
    paused: ({ value, set, warn }) => {
      if (isBoolean(value)) return set("playing", invert(value))
      const text = value!.getText()
      if (Node.isIdentifier(value) || Node.isPropertyAccessExpression(value))
        return set("playing", `${text} === undefined ? undefined : !${text}`)
      warn("`paused` was replaced by `playing`.", "Pass the opposite value.")
    },
    defaultPaused: ({ value, set }) => set("defaultPlaying", invert(value)),
    onPauseChange: removed(
      "`onPauseChange` was removed.",
      "Use `onPlayingChange`, which gets `{ playing }`.",
    ),
  },
  Toggle: {
    onPressedChange: ({ value, set, warn }) => {
      const text = value?.getText() ?? ""
      if (/^set[A-Z]\w*$/.test(text))
        return set("onPressedChange", `(e) => ${text}(e.pressed)`)
      if (readsPressed(value)) return
      warn(
        "`onPressedChange` now gets an object.",
        "Read the new state from `pressed`, as in `(e) => setPressed(e.pressed)`.",
      )
    },
  },
  Slider: {
    "aria-label": perThumb("getAriaLabel"),
    "aria-labelledby": perThumb("getAriaLabelledBy"),
  },
}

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

const transform: Transform = (sourceFile, ctx) => {
  const imports = getImports(sourceFile)
  if (imports.size === 0) return

  const warn = (node: Node) => (message: string, action: string) =>
    ctx.report({
      level: "warn",
      line: node.getStartLineNumber(),
      message,
      action,
    })

  const migrate = (component: string, props: Map<string, Prop>) => {
    for (const [name, run] of Object.entries(PROPS[component])) {
      const prop = props.get(name)
      if (prop) run(prop, (key) => props.get(key))
    }
  }

  const getObjectProps = (object: ObjectLiteralExpression) => {
    const props = new Map<string, Prop>()
    for (const node of object.getProperties()) {
      const isShorthand = Node.isShorthandPropertyAssignment(node)
      const isMethod = Node.isMethodDeclaration(node)
      if (!isShorthand && !isMethod && !Node.isPropertyAssignment(node))
        continue
      props.set(node.getName().replace(/^["']|["']$/g, ""), {
        node,
        value: isMethod
          ? node
          : isShorthand
            ? node.getNameNode()
            : node.getInitializer(),
        set: (name, value) => node.replaceWithText(`${name}: ${value}`),
        remove: () => node.remove(),
        add: (name, value) =>
          object.addPropertyAssignment({ name, initializer: value }),
        warn: warn(node),
      })
    }
    return props
  }

  const usesTour = [...imports.values()].some((name) =>
    /^(use)?Tour/.test(name),
  )

  for (const node of sourceFile.getDescendants().reverse()) {
    if (node.wasForgotten()) continue

    if (Node.isPropertyAssignment(node) && usesTour) {
      const value = node.getInitializer()
      if (
        node.getName() === "action" &&
        node
          .getParentIfKindOrThrow(SyntaxKind.ObjectLiteralExpression)
          .getProperty("label") &&
        Node.isStringLiteral(value) &&
        value.getLiteralValue() === "prev"
      )
        value.setLiteralValue("previous")
      continue
    }

    if (Node.isCallExpression(node)) {
      const hook = imports.get(node.getExpression().getText())
      const component = hook?.replace(/^use/, "")
      const options = node.getArguments()[0]
      // v3 let you edit tags by default in the hook, but not in the component.
      if (hook === "useTagsInput") {
        if (!options) node.addArgument("{ editable: true }")
        else if (
          Node.isObjectLiteralExpression(options) &&
          !options.getProperty("editable")
        )
          options.insertPropertyAssignment(0, {
            name: "editable",
            initializer: "true",
          })
        else if (!Node.isObjectLiteralExpression(options))
          options.replaceWithText(`{ editable: true, ...${options.getText()} }`)
        continue
      }
      if (
        hook?.startsWith("use") &&
        component &&
        PROPS[component] &&
        Node.isObjectLiteralExpression(options)
      )
        migrate(component, getObjectProps(options))
      continue
    }

    if (!Node.isJsxOpeningElement(node) && !Node.isJsxSelfClosingElement(node))
      continue

    const [local, ...parts] = node.getTagNameNode().getText().split(".")
    const name = imports.get(local)
    const component = `${name}${parts.join("")}`.replace(/Root$/, "")
    if (!name || !PROPS[component]) continue
    const isRoot =
      parts[0] === "Root" || name.endsWith("Root") || name === "Toggle"
    if (!isRoot) continue

    const props = new Map<string, Prop>()
    for (const attr of node.getAttributes()) {
      if (!Node.isJsxAttribute(attr)) continue
      const init = attr.getInitializer()
      props.set(attr.getNameNode().getText(), {
        node: attr,
        value: Node.isJsxExpression(init) ? init.getExpression() : init,
        set: (key, value) => {
          const initializer = /^"[^"]*"$/.test(value) ? value : `{${value}}`
          attr.replaceWithText(value === "true" ? key : `${key}=${initializer}`)
        },
        remove: () => attr.remove(),
        add: (key, value) =>
          node.addAttribute({
            name: key,
            initializer: value === "true" ? undefined : `{${value}}`,
          }),
        warn: warn(attr),
      })
    }
    migrate(component, props)
  }
}

export default transform
