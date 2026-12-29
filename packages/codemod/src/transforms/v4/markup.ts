import { Node } from "ts-morph"
import type { SourceFile } from "ts-morph"
import type { Transform } from "../../transform"

type Edit = [start: number, end: number, text: string]

/** Components whose parts had `data-scope` and `data-part` in v3. */
const SCOPES = new Set([
  "accordion",
  "avatar",
  "carousel",
  "checkbox",
  "checkbox-card",
  "clipboard",
  "collapsible",
  "color-picker",
  "combobox",
  "date-input",
  "date-picker",
  "dialog",
  "editable",
  "field",
  "fieldset",
  "file-upload",
  "floating-panel",
  "hover-card",
  "listbox",
  "marquee",
  "menu",
  "navigation-menu",
  "number-input",
  "pagination",
  "pin-input",
  "popover",
  "progress",
  "qr-code",
  "radio-group",
  "rating-group",
  "scroll-area",
  "segment-group",
  "select",
  "slider",
  "splitter",
  "steps",
  "switch",
  "tabs",
  "tags-input",
  "toast",
  "toggle",
  "tooltip",
  "tour",
])

const RENAMED_SCOPES: Record<string, string> = {
  "segment-group": "segmented-control",
}

const RENAMED_PARTS: Record<string, string> = {
  "carousel.item-group": "viewport",
  "carousel.prev-trigger": "previous-trigger",
  "date-picker.prev-trigger": "previous-trigger",
  "field.input": "control",
  "field.select": "control",
  "field.textarea": "control",
  "file-upload.item-delete-trigger": "item-remove-trigger",
  "pagination.prev-trigger": "previous-trigger",
  "steps.prev-trigger": "previous-trigger",
  "tags-input.item-delete-trigger": "item-remove-trigger",
}

/** Parts that no longer have an attribute to select. */
const REMOVED_PARTS = new Set([
  "editable.area",
  "editable.label",
  "field.required-indicator",
  "radio-group.indicator",
  "segment-group.item-control",
])

const attr = (name: string) =>
  `\\[data-${name}=(?:\\\\?["'])?([\\w-]+)(?:\\\\?["'])?\\]`

const SCOPE_FIRST = new RegExp(attr("scope") + attr("part"), "g")
const PART_FIRST = new RegExp(attr("part") + attr("scope"), "g")

function migrateSelectors(text: string) {
  const replace = (match: string, scope: string, part: string) => {
    if (!SCOPES.has(scope) || REMOVED_PARTS.has(`${scope}.${part}`))
      return match
    const name = RENAMED_SCOPES[scope] ?? scope
    return `[data-${name}-${RENAMED_PARTS[`${scope}.${part}`] ?? part}]`
  }
  return text
    .replace(SCOPE_FIRST, replace)
    .replace(PART_FIRST, (match, part, scope) => replace(match, scope, part))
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

  const edits: Edit[] = []

  const warn = (node: Node, message: string, action: string) =>
    ctx.report({
      level: "warn",
      line: node.getStartLineNumber(),
      message,
      action,
    })

  /** `SegmentGroup.Root` and `SegmentGroupRoot` both give `SegmentGroupRoot`. */
  const getTag = (node: Node | undefined) => {
    const element = Node.isJsxElement(node) ? node.getOpeningElement() : node
    if (
      !Node.isJsxOpeningElement(element) &&
      !Node.isJsxSelfClosingElement(element)
    )
      return
    const [local, ...parts] = element.getTagNameNode().getText().split(".")
    const name = imports.get(local)
    return name && `${name}${parts.join("")}`
  }

  const migrateSegmentInputs = () => {
    const tags = sourceFile
      .getDescendants()
      .filter(
        (node) =>
          !Node.isJsxElement(node) &&
          getTag(node) === "SegmentGroupItemHiddenInput",
      )
    if (tags.length === 0) return

    const removals: Edit[] = []
    const roots = new Set<Node>()
    let isSafe = true

    for (const tag of tags) {
      const element = Node.isJsxOpeningElement(tag)
        ? tag.getParentOrThrow()
        : tag
      const parent = element.getParent()
      const root = element
        .getAncestors()
        .find((node) =>
          /^SegmentGroupRoot(Provider)?$/.test(getTag(node) ?? ""),
        )
      const hasProps =
        (Node.isJsxOpeningElement(tag) || Node.isJsxSelfClosingElement(tag)) &&
        tag.getAttributes().length > 0
      if (
        hasProps ||
        !Node.isJsxElement(root) ||
        !(Node.isJsxElement(parent) || Node.isJsxFragment(parent))
      ) {
        isSafe = false
        warn(
          tag,
          "`SegmentGroup.ItemHiddenInput` was removed.",
          "Remove it, and render one `SegmentGroup.HiddenInput` inside `SegmentGroup.Root`.",
        )
        continue
      }
      const before = sourceFile.getFullText().slice(0, element.getStart())
      removals.push([before.trimEnd().length, element.getEnd(), ""])
      roots.add(root)
    }

    const specifier = sourceFile
      .getImportDeclarations()
      .flatMap((decl) => decl.getNamedImports())
      .find((named) => named.getName() === "SegmentGroupItemHiddenInput")
    // The flat import can only change once nothing uses the old part.
    if (specifier && !isSafe) return

    let name = "SegmentGroup.HiddenInput"
    if (specifier) {
      const node = specifier.getNameNode()
      edits.push([node.getStart(), node.getEnd(), "SegmentGroupHiddenInput"])
      name = specifier.getAliasNode()?.getText() ?? "SegmentGroupHiddenInput"
    } else {
      for (const [local, imported] of imports)
        if (imported === "SegmentGroup") name = `${local}.HiddenInput`
    }

    edits.push(...removals)
    for (const root of roots) {
      const hasInput = root
        .getDescendants()
        .some((node) =>
          /^SegmentGroup(HiddenInput|Items)$/.test(getTag(node) ?? ""),
        )
      if (hasInput || !Node.isJsxElement(root)) continue
      const closing = root.getClosingElement().getStart()
      edits.push([closing, closing, `<${name} />\n`])
    }
  }

  migrateSegmentInputs()

  for (const node of sourceFile.getDescendants()) {
    if (
      Node.isStringLiteral(node) ||
      Node.isNoSubstitutionTemplateLiteral(node) ||
      Node.isTemplateHead(node) ||
      Node.isTemplateMiddle(node) ||
      Node.isTemplateTail(node)
    ) {
      const text = node.getText()
      const migrated = migrateSelectors(text)
      if (migrated !== text)
        edits.push([node.getStart(), node.getEnd(), migrated])
      if (/data-(scope|part)\b/.test(migrated))
        warn(
          node,
          "`data-scope` and `data-part` were replaced by one attribute.",
          "Use `data-<component>-<part>`, as in `[data-dialog-content]`.",
        )
      continue
    }

    const tag = getTag(node)
    if (Node.isJsxElement(node) || !tag) continue

    if (
      tag === "PinInputRoot" &&
      (Node.isJsxOpeningElement(node) || Node.isJsxSelfClosingElement(node))
    ) {
      const placeholder = node.getAttribute("placeholder")
      if (!placeholder) continue
      const inputs = node
        .getParentOrThrow()
        .getDescendants()
        .filter(
          (child) =>
            !Node.isJsxElement(child) && getTag(child) === "PinInputInput",
        )
      if (inputs.length === 0 || Node.isJsxSelfClosingElement(node)) {
        warn(
          placeholder,
          "`placeholder` moved from `PinInput.Root`.",
          "Set it on each `PinInput.Input`.",
        )
        continue
      }
      const start = placeholder.getStart()
      const before = sourceFile.getFullText().slice(0, start)
      const line = before.slice(before.lastIndexOf("\n") + 1)
      // Keeps the line break, which may end a comment.
      const space = line.trim() ? line.length - line.trimEnd().length : 0
      edits.push([start - space, placeholder.getEnd(), ""])
      for (const input of inputs) {
        if (
          !Node.isJsxOpeningElement(input) &&
          !Node.isJsxSelfClosingElement(input)
        )
          continue
        if (input.getAttribute("placeholder")) continue
        const attributes = input.getAttributes()
        const spread = attributes.findIndex(Node.isJsxSpreadAttribute)
        const previous = spread < 0 ? attributes.at(-1) : attributes[spread - 1]
        const end = (previous ?? input.getTagNameNode()).getEnd()
        edits.push([end, end, ` ${placeholder.getText()}`])
      }
    }
  }

  if (edits.length === 0) return
  let text = sourceFile.getFullText()
  for (const [start, end, value] of edits.sort((a, b) => b[0] - a[0]))
    text = text.slice(0, start) + value + text.slice(end)
  sourceFile.replaceWithText(text)
}

export default transform
