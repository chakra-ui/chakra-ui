import { Node, SyntaxKind } from "ts-morph"
import type { JsxElement, SourceFile } from "ts-morph"
import type { Transform } from "../../transform"

const PARTS: Record<string, string> = {
  Branch: "NodeGroup",
  BranchContent: "NodeGroupContent",
  BranchControl: "Node",
  BranchIndentGuide: "IndentGuide",
  BranchIndicator: "NodeIndicator",
  BranchText: "NodeText",
  BranchTrigger: "NodeExpandTrigger",
  Item: "Node",
  ItemIndicator: "NodeIndicator",
  ItemText: "NodeText",
}

const INDICATOR_TYPES: Record<string, string> = {
  BranchIndicator: "expanded",
  ItemIndicator: "selected",
}

const NODES_PROPS: Record<string, string> = {
  branchProps: "groupProps",
  branchContentProps: "groupContentProps",
}

const ROWS = ["BranchControl", "Item"]

const CELL_PROPS =
  /^(gap|columnGap|rowGap|flexWrap|display|alignItems|align|justifyContent|justify|flexDirection)$/

interface Edit {
  start: number
  end: number
  text: string
}

const HOOKS = /^useTreeView(Context|Styles)?$/

const REMOVED_METHOD = /^get(Branch\w*|Item(Text|Indicator)?)Props$/

function getLocals(sourceFile: SourceFile) {
  const namespaces = new Set<string>()
  const hooks = new Set<string>()
  const imported = sourceFile
    .getImportDeclarations()
    .filter((decl) =>
      /^@chakra-ui\/react(\/|$)/.test(decl.getModuleSpecifierValue()),
    )
    .flatMap((decl) => decl.getNamedImports())

  for (const named of imported) {
    const name = named.getName()
    const local = named.getAliasNode()?.getText() ?? name
    if (name === "TreeView") namespaces.add(local)
    if (HOOKS.test(name)) hooks.add(local)
  }

  const isV4 = imported.some((named) =>
    /^TreeView(Cell|Nodes)$/.test(named.getName()),
  )
  const flat = imported.filter((named) => {
    const [, part] =
      named.getName().match(/^TreeView(\w+?)(Render)?(Props)?$/) ?? []
    return !!PARTS[part] || (part === "Node" && !isV4)
  })

  const instances = new Set(
    sourceFile
      .getDescendantsOfKind(SyntaxKind.VariableDeclaration)
      .filter((decl) => {
        const init = decl.getInitializer()
        return (
          Node.isCallExpression(init) &&
          hooks.has(init.getExpression().getText())
        )
      })
      .map((decl) => decl.getName()),
  )

  return { namespaces, flat, instances }
}

/** In v3 this rendered the whole collection. In v4 it is a single row. */
function isCollectionNode(tag: Node) {
  const element = tag.getParent()
  if (!Node.isJsxSelfClosingElement(element)) return false
  const attr = element.getAttribute("render")
  if (!Node.isJsxAttribute(attr)) return false
  const value = attr.getInitializer()
  const render = Node.isJsxExpression(value) ? value.getExpression() : undefined
  return (
    !!render &&
    !Node.isJsxElement(render) &&
    !Node.isJsxSelfClosingElement(render)
  )
}

const transform: Transform = (sourceFile, ctx) => {
  const { namespaces, flat, instances } = getLocals(sourceFile)
  const edits: Edit[] = []

  const warn = (node: Node, message: string, action: string) =>
    ctx.report({
      level: "warn",
      line: node.getStartLineNumber(),
      message,
      action,
    })

  const replace = (node: Node, text: string) =>
    edits.push({ start: node.getStart(), end: node.getEnd(), text })

  const insert = (position: number, text: string) =>
    edits.push({ start: position, end: position, text })

  for (const named of flat) {
    warn(
      named,
      `\`${named.getText()}\` was renamed.`,
      "Rename it by hand; only the dot syntax is migrated for you.",
    )
  }
  if (namespaces.size === 0 && instances.size === 0) return

  const isV3 =
    [...namespaces].some((namespace) =>
      new RegExp(
        `\\b${namespace}\\.(Branch\\w*|Item\\w*|NodeRenderProps|NodeProps<)`,
      ).test(sourceFile.getFullText()),
    ) ||
    sourceFile
      .getDescendantsOfKind(SyntaxKind.PropertyAccessExpression)
      .some(
        (node) =>
          node.getName() === "Node" &&
          namespaces.has(node.getExpression().getText()) &&
          isCollectionNode(node),
      )

  const wrapChildren = (element: JsxElement, cell: string) => {
    const start = element.getOpeningElement().getEnd()
    const end = element.getClosingElement().getStart()
    if (start === end) return insert(start, `<${cell}></${cell}>`)
    insert(start, `<${cell}>`)
    insert(end, `</${cell}>`)
  }

  const addCell = (tag: Node, namespace: string) => {
    const opening = tag.getParentOrThrow()
    const cell = `${namespace}.Cell`
    const warnCell = () =>
      warn(
        tag,
        `The row's children now go inside \`${cell}\`.`,
        `Wrap them in \`${cell}\` by hand.`,
      )

    if (!Node.isJsxOpeningElement(opening)) return warnCell()

    const moved = opening
      .getAttributes()
      .filter(Node.isJsxAttribute)
      .map((attr) => attr.getNameNode().getText())
      .filter((name) => CELL_PROPS.test(name))
    if (moved.length > 0) {
      warn(
        tag,
        `\`${moved.join("`, `")}\` on the row no longer lays out its children.`,
        `Move it to \`${cell}\`.`,
      )
    }

    const element = opening.getParentIfKindOrThrow(SyntaxKind.JsxElement)
    const asChild = opening.getAttribute("asChild")
    if (!asChild || /=\{false\}$/.test(asChild.getText()))
      return wrapChildren(element, cell)

    const children = element
      .getJsxChildren()
      .filter((child) => !Node.isJsxText(child) || child.getText().trim())
    if (children.length === 1 && Node.isJsxElement(children[0]))
      return wrapChildren(children[0], cell)
    warnCell()
  }

  const migrateTag = (tag: Node, part: Node, namespace: string) => {
    const name = part.getText()
    const opening = tag.getParentOrThrow()

    if (name === "Node") {
      if (!isCollectionNode(tag)) {
        if (isV3 && Node.isJsxSelfClosingElement(opening))
          warn(
            tag,
            `\`${namespace}.Node\` is now a single row.`,
            `Use \`${namespace}.Nodes\` to render the whole collection.`,
          )
        return
      }
      replace(part, "Nodes")
      for (const attr of opening
        .asKindOrThrow(SyntaxKind.JsxSelfClosingElement)
        .getAttributes()) {
        if (!Node.isJsxAttribute(attr)) continue
        const renamed = NODES_PROPS[attr.getNameNode().getText()]
        if (renamed) replace(attr.getNameNode(), renamed)
      }
      return
    }

    replace(part, PARTS[name])
    if (Node.isJsxClosingElement(opening)) return
    if (INDICATOR_TYPES[name])
      insert(tag.getEnd(), ` type="${INDICATOR_TYPES[name]}"`)
    if (ROWS.includes(name)) addCell(tag, namespace)
  }

  for (const node of sourceFile.getDescendants()) {
    if (Node.isPropertyAccessExpression(node)) {
      const namespace = node.getExpression().getText()
      const name = node.getName()

      if (instances.has(namespace)) {
        const slot = name[0].toUpperCase() + name.slice(1)
        if (REMOVED_METHOD.test(name))
          warn(
            node,
            `\`${name}\` was removed.`,
            "Use `getNodeProps`, `getNodeGroupProps` or `getNodeGroupContentProps`.",
          )
        else if (PARTS[slot])
          warn(
            node,
            `The \`${name}\` styles were renamed.`,
            `Use \`${PARTS[slot][0].toLowerCase()}${PARTS[slot].slice(1)}\`.`,
          )
        continue
      }

      if (!namespaces.has(namespace) || !(PARTS[name] || name === "Node"))
        continue

      const parent = node.getParent()
      if (
        Node.isJsxOpeningElement(parent) ||
        Node.isJsxSelfClosingElement(parent) ||
        Node.isJsxClosingElement(parent)
      ) {
        migrateTag(node, node.getNameNode(), namespace)
      } else if (PARTS[name]) {
        replace(node.getNameNode(), PARTS[name])
        if (ROWS.includes(name))
          warn(
            node,
            `The row's children now go inside \`${namespace}.Cell\`.`,
            `Wrap them in \`${namespace}.Cell\` where you render it.`,
          )
        if (INDICATOR_TYPES[name])
          warn(
            node,
            `\`${namespace}.NodeIndicator\` needs a \`type\`.`,
            `Pass \`type="${INDICATOR_TYPES[name]}"\` where you render it.`,
          )
      } else if (isV3) {
        replace(node.getNameNode(), "Nodes")
      }
      continue
    }

    if (Node.isQualifiedName(node)) {
      if (!namespaces.has(node.getLeft().getText())) continue
      const right = node.getRight()
      const name = right.getText()
      const part = name.replace(/Props$/, "")
      if (Node.isTypeQuery(node.getParent())) {
        if (PARTS[name]) replace(right, PARTS[name])
        else if (name === "Node" && isV3) replace(right, "Nodes")
        continue
      }
      if (name === "NodeRenderProps") replace(right, "NodesRenderProps")
      else if (name === "NodeProps" && isV3) replace(right, "NodesProps")
      else if (name !== part && PARTS[part])
        replace(right, `${PARTS[part]}Props`)
    }
  }

  if (edits.length === 0) return

  let text = sourceFile.getFullText()
  for (const { start, end, text: replacement } of edits.sort(
    (a, b) => b.start - a.start || b.end - a.end,
  )) {
    text = text.slice(0, start) + replacement + text.slice(end)
  }
  sourceFile.replaceWithText(text)
}

export default transform
