import { Node, SyntaxKind } from "ts-morph"
import type { SourceFile } from "ts-morph"
import type { Transform } from "../../transform"

const PARTS: Record<string, Record<string, string>> = {
  Carousel: { ItemGroup: "Viewport" },
  FileUpload: { ItemDeleteTrigger: "ItemRemoveTrigger" },
  TagsInput: { ItemDeleteTrigger: "ItemRemoveTrigger" },
}

const PROPS: Record<string, Record<string, string>> = {
  CarouselRoot: { slideCount: "count", autoplay: "autoPlay" },
  DateInputRoot: { isDateUnavailable: "unavailable" },
  DatePickerRoot: {
    isDateUnavailable: "unavailable",
    outsideDaySelectable: "allowOutsideDaySelection",
  },
  FloatingPanelRoot: { getAnchorPosition: "defaultPosition" },
  FloatingPanelResizeTrigger: { axis: "placement" },
  FloatingPanelResizeTriggers: { axes: "placements" },
  PinInputRoot: { type: "validationType", sanitizeValue: "normalizeValue" },
  ProgressRoot: { defaultValue: "value" },
  ProgressCircleRoot: { defaultValue: "value" },
  TagsInputRoot: { sanitizeValue: "normalizeValue" },
}

const HOOKS: Record<string, string> = {
  useCarousel: "CarouselRoot",
  useDateInput: "DateInputRoot",
  useDatePicker: "DatePickerRoot",
  useFloatingPanel: "FloatingPanelRoot",
  usePinInput: "PinInputRoot",
  useProgress: "ProgressRoot",
  useTagsInput: "TagsInputRoot",
}

const FLAT_PARTS = new Map(
  Object.entries(PARTS).flatMap(([component, parts]) =>
    Object.entries(parts).flatMap(([from, to]) => [
      [`${component}${from}`, `${component}${to}`] as const,
      [`${component}${from}Props`, `${component}${to}Props`] as const,
    ]),
  ),
)

const isChakra = (source = "") => /^@chakra-ui\/react(\/|$)/.test(source)

/** Other files may read these names, so they have to stay as they are. */
function isExposed(sourceFile: SourceFile, name: string) {
  return sourceFile
    .getDescendants()
    .some(
      (node) =>
        (Node.isShorthandPropertyAssignment(node) ||
          (Node.isExportSpecifier(node) && !node.getAliasNode())) &&
        node.getName() === name,
    )
}

const isTaken = (sourceFile: SourceFile, name: string) =>
  sourceFile
    .getDescendantsOfKind(SyntaxKind.Identifier)
    .some((node) => node.getText() === name)

function renameExports(sourceFile: SourceFile) {
  for (const decl of sourceFile.getExportDeclarations()) {
    if (!isChakra(decl.getModuleSpecifierValue())) continue
    for (const named of decl.getNamedExports()) {
      const name = named.getName()
      const renamed = FLAT_PARTS.get(name)
      if (!renamed) continue
      if (!named.getAliasNode()) named.setAlias(name)
      named.setName(renamed)
    }
  }
}

function getImports(sourceFile: SourceFile) {
  const imports = new Map<string, string>()
  for (const decl of sourceFile.getImportDeclarations()) {
    if (!isChakra(decl.getModuleSpecifierValue())) continue
    for (const named of decl.getNamedImports()) {
      const name = named.getName()
      const renamed = FLAT_PARTS.get(name)
      if (renamed) {
        if (!named.getAliasNode()) {
          if (isExposed(sourceFile, name) || isTaken(sourceFile, renamed))
            named.setAlias(name)
          else named.renameAlias(renamed)
        }
        named.setName(renamed)
        if (named.getAliasNode()?.getText() === renamed) named.removeAlias()
      }
      imports.set(
        named.getAliasNode()?.getText() ?? named.getName(),
        named.getName(),
      )
    }
  }
  return imports
}

const transform: Transform = (sourceFile, ctx) => {
  renameExports(sourceFile)
  const imports = getImports(sourceFile)
  if (imports.size === 0) return

  const conflict = (node: Node, from: string, to: string) =>
    ctx.report({
      level: "warn",
      line: node.getStartLineNumber(),
      message: `\`${from}\` is now \`${to}\`, but both are set here.`,
      action: `Remove \`${from}\`.`,
    })

  for (const node of sourceFile.getDescendants()) {
    if (node.wasForgotten()) continue

    if (Node.isPropertyAccessExpression(node) || Node.isQualifiedName(node)) {
      const left = Node.isQualifiedName(node)
        ? node.getLeft()
        : node.getExpression()
      const right = Node.isQualifiedName(node)
        ? node.getRight()
        : node.getNameNode()
      const component = imports.get(left.getText())
      if (!component) continue
      const renamed = FLAT_PARTS.get(`${component}${right.getText()}`)
      if (renamed) right.replaceWithText(renamed.slice(component.length))
      continue
    }

    if (Node.isJsxOpeningElement(node) || Node.isJsxSelfClosingElement(node)) {
      const [local, ...parts] = node.getTagNameNode().getText().split(".")
      const name = imports.get(local)
      const props = name && PROPS[`${name}${parts.join("")}`]
      if (!props) continue
      for (const [from, to] of Object.entries(props)) {
        const attr = node.getAttribute(from)
        if (!attr || !Node.isJsxAttribute(attr)) continue
        if (node.getAttribute(to)) conflict(attr, from, to)
        else attr.getNameNode().replaceWithText(to)
      }
      continue
    }

    if (Node.isCallExpression(node)) {
      const hook = imports.get(node.getExpression().getText())
      const props = hook && PROPS[HOOKS[hook]]
      const options = node.getArguments()[0]
      if (!props || !Node.isObjectLiteralExpression(options)) continue
      for (const [from, to] of Object.entries(props)) {
        const prop = options.getProperty(from)
        if (!prop) continue
        if (options.getProperty(to)) conflict(prop, from, to)
        else if (Node.isShorthandPropertyAssignment(prop))
          prop.replaceWithText(`${to}: ${from}`)
        else if (
          Node.isPropertyAssignment(prop) ||
          Node.isMethodDeclaration(prop)
        )
          prop.getNameNode().replaceWithText(to)
      }
    }
  }
}

export default transform
