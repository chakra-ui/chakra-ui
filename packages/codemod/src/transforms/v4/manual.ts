import { Node } from "ts-morph"
import type { SourceFile } from "ts-morph"
import type { Transform } from "../../transform"

interface Component {
  /** A prop every v4 usage has. A spread, stored as `...`, may set it. */
  required: { prop: string; message: string; action: string }
  /** Removed props of the root and the hook, with what to do instead. */
  props: Record<string, string>
  /** Parts that take `value` in place of `index`. */
  indexParts?: string[]
}

const TEXT_STATE =
  "Keep the text in your own state, return it from `getValueText` and save it in `onCommit`."

const EDITING_STATE =
  'Use `editingValue`, `defaultEditingValue` and `onEditingValueChange`. The value is `""` while editing and `null` otherwise.'

const COMPONENTS: Record<string, Component> = {
  Editable: {
    required: {
      prop: "getValueText",
      message: "Editable no longer stores its text.",
      action: `${TEXT_STATE} Render the text inside \`Editable.Preview\`.`,
    },
    props: {
      value: TEXT_STATE,
      defaultValue: TEXT_STATE,
      onValueChange: `${TEXT_STATE} To follow each keystroke, use \`onChange\` on \`Editable.Input\`.`,
      onValueCommit:
        "Use `onCommit` and read the new text from `text`. Its `value` is something else, and it only fires when the text changed.",
      onValueRevert:
        "Use `onCancel`. It no longer gets the text, so read it from your own state.",
      onPointerDownOutside: "Use `onInteractOutside`.",
      onFocusOutside: "Use `onInteractOutside`.",
      edit: EDITING_STATE,
      defaultEdit: EDITING_STATE,
      onEditChange: EDITING_STATE,
      placeholder:
        "Set it on `Editable.Input`, and render your own fallback in `Editable.Preview`.",
      maxLength: "Set it on `Editable.Input`.",
      readOnly: "Return `false` from `canEdit`.",
      required: "Set `aria-required` on `Editable.Input`.",
      invalid: "Set `aria-invalid` on `Editable.Input`.",
      submitMode:
        "To stop Enter from saving, call `preventDefault()` in `onKeyDown` on `Editable.Input`.",
      selectOnFocus: "It has no replacement.",
      autoResize: "It has no replacement.",
      name: "Submit the text from your own state.",
      form: "Submit the text from your own state.",
      translations: "Set `aria-label` on the parts.",
    },
  },
  Steps: {
    required: {
      prop: "items",
      message: "Steps now needs the list of steps.",
      action:
        "Pass `items`, where each step has a unique `value`. Mark the steps before the initial one as `completed`.",
    },
    props: {
      count: "Pass `items` instead.",
      step: 'Use `value`, the `value` of the current step. Past the last step it is `"__complete__"`.',
      defaultStep: "Use `defaultValue`, the `value` of the first step to show.",
      onStepChange: "Use `onValueChange`, which gets `{ value, index }`.",
      onStepComplete: "Use `onComplete`.",
      isStepValid:
        "Set `invalid: true` on the step in `items` when the check fails.",
      isStepSkippable:
        "Set `optional` on the step in `items`. Don't also mark it `invalid`, which blocks the next step.",
      onStepInvalid:
        "Use `onNavigationBlocked`, which gets `{ value, index, targetValue, blockedBy, reason }`.",
    },
    indexParts: ["Item", "Content"],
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

  const warn = (node: Node, message: string, action: string) =>
    ctx.report({
      level: "warn",
      line: node.getStartLineNumber(),
      message,
      action,
    })

  const checkRoot = (name: string, node: Node, props: Map<string, Node>) => {
    const { required, props: removed } = COMPONENTS[name]
    if (!props.has(required.prop) && !props.has("..."))
      warn(node, required.message, required.action)

    for (const [prop, prev] of props) {
      if (Object.hasOwn(removed, prop))
        warn(prev, `\`${prop}\` was removed from ${name}.`, removed[prop])
    }

    const mode = props.get("activationMode")
    if (name !== "Editable" || !mode) return
    const value =
      Node.isJsxAttribute(mode) || Node.isPropertyAssignment(mode)
        ? mode.getInitializer()
        : undefined
    const literal = Node.isJsxExpression(value) ? value.getExpression() : value
    if (!Node.isStringLiteral(literal)) return
    if (literal.getLiteralValue() === "none") literal.setLiteralValue("manual")
    if (literal.getLiteralValue() === "focus")
      warn(
        mode,
        '`activationMode="focus"` was removed.',
        'Use `"click"`, the new default.',
      )
  }

  for (const node of sourceFile.getDescendants()) {
    if (node.wasForgotten()) continue

    if (Node.isCallExpression(node)) {
      const hook = imports.get(node.getExpression().getText())
      const name = hook?.startsWith("use") ? hook.slice(3) : ""
      if (!Object.hasOwn(COMPONENTS, name)) continue
      const options = node.getArguments()[0]
      if (options && !Node.isObjectLiteralExpression(options)) continue
      const props = new Map<string, Node>()
      for (const prop of options?.getProperties() ?? []) {
        props.set(Node.isSpreadAssignment(prop) ? "..." : prop.getName(), prop)
      }
      checkRoot(name, node, props)
      continue
    }

    if (!Node.isJsxOpeningElement(node) && !Node.isJsxSelfClosingElement(node))
      continue

    const [local, ...parts] = node.getTagNameNode().getText().split(".")
    const tag = `${imports.get(local)}${parts.join("")}`
    const name = Object.keys(COMPONENTS).find((key) => tag.startsWith(key))
    if (!name) continue

    const props = new Map<string, Node>()
    for (const attr of node.getAttributes()) {
      props.set(
        Node.isJsxAttribute(attr) ? attr.getNameNode().getText() : "...",
        attr,
      )
    }

    const part = tag.slice(name.length)
    const index = props.get("index")
    if (part === "Root") checkRoot(name, node, props)
    else if (index && COMPONENTS[name].indexParts?.includes(part))
      warn(
        index,
        `\`${name}.${part}\` no longer takes \`index\`.`,
        "Pass the `value` of its step.",
      )
  }
}

export default transform
