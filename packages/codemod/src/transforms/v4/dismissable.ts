import { Node } from "ts-morph"
import type { ObjectLiteralExpression, SourceFile } from "ts-morph"
import type { Transform } from "../../transform"

interface Prop {
  node: Node
  /** `undefined` for a prop without a value, such as `closeOnEscape`. */
  value: Node | undefined
  set(name: string, value: string): void
  remove(): void
}

type Props = Map<string, Prop>

const DIALOGS = ["Dialog", "Drawer"]

const DISMISSABLE = [...DIALOGS, "Popover", "ActionBar", "Tour"]

const FOCUS = [...DIALOGS, "Popover", "ActionBar", "FloatingPanel"]

const EVENTS = [
  "onEscapeKeyDown",
  "onInteractOutside",
  "onPointerDownOutside",
  "onFocusOutside",
  "onRequestDismiss",
]

const EVENT_COMPONENTS = [
  ...DISMISSABLE,
  "Menu",
  "Select",
  "Combobox",
  "HoverCard",
  "ColorPicker",
]

const COMPONENTS = new Set([...FOCUS, ...EVENT_COMPONENTS, "Tooltip"])

/** Marks props we can't see, from a spread or the root of a `PropsProvider`. */
const HIDDEN = "..."

function getBoolean(prop: Prop | undefined) {
  if (!prop) return
  if (!prop.value || Node.isTrueLiteral(prop.value)) return true
  if (Node.isFalseLiteral(prop.value)) return false
  return "unknown"
}

/** Whether pressing outside closes it when nothing is set, same in v3 and v4. */
function closesOnPressOutside(component: string, props: Props) {
  if (props.has(HIDDEN)) return "unknown"
  if (!DIALOGS.includes(component)) return true
  const role = props.get("role")
  const isAlert =
    Node.isStringLiteral(role?.value) &&
    role.value.getLiteralValue() === "alertdialog"
  const modal = getBoolean(props.get("modal"))
  if (isAlert || modal === false) return false
  if (modal === "unknown" || (role && !Node.isStringLiteral(role.value)))
    return "unknown"
  return true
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

function addImport(sourceFile: SourceFile, name: string) {
  const decl = sourceFile
    .getImportDeclarations()
    .find(
      (decl) =>
        decl.getModuleSpecifierValue() === "@chakra-ui/react" &&
        !decl.isTypeOnly() &&
        !decl.getNamespaceImport(),
    )
  if (decl) decl.addNamedImport(name)
  else
    sourceFile.addImportDeclaration({
      moduleSpecifier: "@chakra-ui/react",
      namedImports: [name],
    })
}

const transform: Transform = (sourceFile, ctx) => {
  const imports = getImports(sourceFile)
  if (imports.size === 0) return

  let needsImport = false

  const warn = (prop: Prop, message: string, action: string) =>
    ctx.report({
      level: "warn",
      line: prop.node.getStartLineNumber(),
      message,
      action,
    })

  const migrateDismiss = (component: string, props: Props) => {
    const outsideProp = props.get("closeOnInteractOutside")
    const escapeProp = props.get("closeOnEscape")
    const [prop, extra] = [outsideProp, escapeProp].filter((p) => !!p)
    if (!prop) return

    const byDefault = closesOnPressOutside(component, props)
    const outside = getBoolean(outsideProp) ?? byDefault
    const escape =
      getBoolean(escapeProp) ?? (props.has(HIDDEN) ? "unknown" : true)

    if (
      props.has("dismissable") ||
      outside === "unknown" ||
      escape === "unknown"
    )
      return warn(
        prop,
        "`closeOnInteractOutside` and `closeOnEscape` were replaced by `dismissable`.",
        "Pass a boolean, `isDismissedFromInside` to ignore presses outside, or a function that checks `details.reason`.",
      )

    extra?.remove()
    if (outside && escape) {
      if (byDefault === true) prop.remove()
      else prop.set("dismissable", "true")
    } else if (outside) {
      prop.set("dismissable", '(details) => details.reason !== "escape-key"')
    } else if (escape) {
      prop.set("dismissable", "isDismissedFromInside")
      needsImport = true
    } else {
      prop.set("dismissable", "false")
    }
  }

  const migrateFocus = (props: Props, from: string, to: string) => {
    const prop = props.get(from)
    if (!prop) return
    const value = getBoolean(prop)
    if (value === true) prop.remove()
    else if (value === false) {
      props.get(to)?.remove()
      prop.set(to, "false")
    } else warn(prop, `\`${from}\` was removed.`, `Use \`${to}\`.`)
  }

  const migrate = (component: string, props: Props) => {
    if (DISMISSABLE.includes(component)) migrateDismiss(component, props)

    if (FOCUS.includes(component))
      migrateFocus(props, "restoreFocus", "finalFocusEl")

    if (component === "Popover") {
      migrateFocus(props, "autoFocus", "initialFocusEl")
      props.get("portalled")?.remove()
    }

    if (component === "ActionBar") {
      const prop = props.get("autoFocus")
      if (getBoolean(prop) === false)
        migrateFocus(props, "autoFocus", "initialFocusEl")
      else if (prop)
        warn(
          prop,
          "`autoFocus` was removed.",
          "Return the element to focus from `initialFocusEl`.",
        )
      props.get("portalled")?.remove()
    }

    if (component === "Tooltip") {
      for (const name of [
        "closeOnEscape",
        "closeOnPointerDown",
        "closeOnScroll",
      ]) {
        const prop = props.get(name)
        if (!prop) continue
        if (getBoolean(prop) === true) prop.remove()
        else
          warn(
            prop,
            `\`${name}\` was removed.`,
            "Control the tooltip with `open` to keep it open.",
          )
      }
    }

    if (DIALOGS.includes(component)) {
      for (const name of ["trapFocus", "preventScroll"]) {
        const prop = props.get(name)
        if (prop)
          warn(
            prop,
            `\`${name}\` was removed.`,
            'Use `modal`. `modal="trap-focus"` traps focus without locking the scroll.',
          )
      }
    }

    if (EVENT_COMPONENTS.includes(component)) {
      for (const name of EVENTS) {
        const prop = props.get(name)
        if (prop)
          warn(
            prop,
            `\`${name}\` was removed.`,
            "Use `dismissable` to keep it open, or `onOpenChange` to react to it closing.",
          )
      }
    }
  }

  const getObjectProps = (object: ObjectLiteralExpression) => {
    const props: Props = new Map()
    for (const node of object.getProperties()) {
      if (Node.isSpreadAssignment(node)) {
        props.set(HIDDEN, { node, value: node, set() {}, remove() {} })
        continue
      }
      props.set(node.getName(), {
        node,
        value: Node.isPropertyAssignment(node) ? node.getInitializer() : node,
        set: (name, value) => node.replaceWithText(`${name}: ${value}`),
        remove: () => node.remove(),
      })
    }
    return props
  }

  for (const node of sourceFile.getDescendants().reverse()) {
    if (node.wasForgotten()) continue

    if (Node.isCallExpression(node)) {
      const hook = imports.get(node.getExpression().getText())
      const component = hook?.startsWith("use") ? hook.slice(3) : ""
      const options = node.getArguments()[0]
      if (COMPONENTS.has(component) && Node.isObjectLiteralExpression(options))
        migrate(component, getObjectProps(options))
      continue
    }

    if (!Node.isJsxOpeningElement(node) && !Node.isJsxSelfClosingElement(node))
      continue

    const [local, ...parts] = node.getTagNameNode().getText().split(".")
    const tag = `${imports.get(local)}${parts.join("")}`
    const component =
      tag === "CommandDialog"
        ? "Dialog"
        : tag.replace(/(Root|(Root)?PropsProvider)$/, "")
    if (tag === component || !COMPONENTS.has(component)) continue

    const props: Props = new Map()
    for (const attr of node.getAttributes()) {
      if (!Node.isJsxAttribute(attr)) {
        props.set(HIDDEN, { node: attr, value: attr, set() {}, remove() {} })
        continue
      }
      const init = attr.getInitializer()
      props.set(attr.getNameNode().getText(), {
        node: attr,
        value: Node.isJsxExpression(init) ? init.getExpression() : init,
        set: (name, value) =>
          attr.replaceWithText(value === "true" ? name : `${name}={${value}}`),
        remove: () => attr.remove(),
      })
    }

    if (!tag.endsWith("PropsProvider")) {
      migrate(component, props)
      continue
    }
    const value = props.get("value")
    if (!Node.isObjectLiteralExpression(value?.value)) continue
    migrate(component, getObjectProps(value.value).set(HIDDEN, value))
  }

  if (needsImport && !imports.has("isDismissedFromInside"))
    addImport(sourceFile, "isDismissedFromInside")
}

export default transform
