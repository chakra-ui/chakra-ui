import { describe, expect, test } from "vitest"
import type { Diagnostic } from "../src/transform"
import transform from "../src/transforms/v4/tree-view"
import {
  applyTransform,
  applyTransformMultiple,
  createTestProject,
} from "./test-utils"

const wrap = (code: string) =>
  `import { TreeView } from "@chakra-ui/react"\n${code}`

const example = wrap(`
const App = () => (
  <TreeView.Node<Node>
    indentGuide={<TreeView.BranchIndentGuide />}
    branchProps={{ p: "1" }}
    render={({ node, nodeState }) =>
      nodeState.isBranch ? (
        <TreeView.BranchControl role="none">
          <TreeView.BranchTrigger><TreeView.BranchIndicator asChild><Icon /></TreeView.BranchIndicator></TreeView.BranchTrigger>
          <TreeView.BranchText>{node.name}</TreeView.BranchText>
        </TreeView.BranchControl>
      ) : (
        <TreeView.Item asChild>
          <a href={node.href}><TreeView.ItemText>{node.name}</TreeView.ItemText><TreeView.ItemIndicator /></a>
        </TreeView.Item>
      )
    }
  />
)`)

function getWarnings(source: string) {
  const warnings: string[] = []
  const project = createTestProject()
  transform(project.createSourceFile("test.tsx", source), {
    project,
    filePath: "test.tsx",
    dry: true,
    report: (d: Omit<Diagnostic, "file">) => warnings.push(d.message),
  })
  return warnings
}

describe("v4/tree-view", () => {
  test("migrates the collection helper, rows and parts", async () => {
    expect(getWarnings(example)).toEqual([])
    expect(await applyTransform(transform, example)).toMatchInlineSnapshot(`
      "import { TreeView } from '@chakra-ui/react'

      const App = () => (
        <TreeView.Nodes<Node>
          indentGuide={<TreeView.IndentGuide />}
          groupProps={{ p: '1' }}
          render={({ node, nodeState }) =>
            nodeState.isBranch ? (
              <TreeView.Node role="none">
                <TreeView.Cell>
                  <TreeView.NodeExpandTrigger>
                    <TreeView.NodeIndicator type="expanded" asChild>
                      <Icon />
                    </TreeView.NodeIndicator>
                  </TreeView.NodeExpandTrigger>
                  <TreeView.NodeText>{node.name}</TreeView.NodeText>
                </TreeView.Cell>
              </TreeView.Node>
            ) : (
              <TreeView.Node asChild>
                <a href={node.href}>
                  <TreeView.Cell>
                    <TreeView.NodeText>{node.name}</TreeView.NodeText>
                    <TreeView.NodeIndicator type="selected" />
                  </TreeView.Cell>
                </a>
              </TreeView.Node>
            )
          }
        />
      )
      "
    `)
  })

  test("is idempotent", async () => {
    expect(await applyTransformMultiple(transform, example)).toBe(
      await applyTransform(transform, example),
    )
  })

  test("migrates part types", async () => {
    const source = wrap(`
type A = TreeView.BranchControlProps
type B = TreeView.NodeProps<File>
type C = TreeView.NodeRenderProps<File>
type D = TreeView.RootProps`)
    const output = await applyTransform(transform, source)
    expect(output).toContain("type A = TreeView.NodeProps\n")
    expect(output).toContain("type B = TreeView.NodesProps<File>")
    expect(output).toContain("type C = TreeView.NodesRenderProps<File>")
    expect(output).toContain("type D = TreeView.RootProps")
    expect(await applyTransformMultiple(transform, source)).toBe(output)
  })

  test("leaves v4 rows alone", async () => {
    const source = wrap(`
const App = () => (
  <TreeView.Node render={<a href="/" />}>
    <TreeView.Cell>File</TreeView.Cell>
  </TreeView.Node>
)
type Props = TreeView.NodeProps
`).replaceAll('"@chakra-ui/react"', "'@chakra-ui/react'")
    expect(await applyTransform(transform, source)).toBe(source)
  })

  test.each([
    ["<TreeView.Item />", "children now go inside"],
    ["<TreeView.Item asChild>{link}</TreeView.Item>", "children now go inside"],
    ['<TreeView.Item gap="4">a</TreeView.Item>', "no longer lays out"],
    ["TreeView.BranchIndicator", "needs a `type`"],
    ["[<TreeView.ItemText />, <TreeView.Node {...props} />]", "single row"],
  ])("reports %s", (code, message) => {
    const warnings = getWarnings(wrap(`const a = ${code}`))
    expect(warnings).toHaveLength(1)
    expect(warnings[0]).toContain(message)
  })

  test("keeps an empty row valid", async () => {
    const output = await applyTransform(
      transform,
      wrap("const a = <TreeView.Item></TreeView.Item>"),
    )
    expect(output).toMatch(
      /<TreeView.Node>\s*<TreeView.Cell><\/TreeView.Cell>\s*<\/TreeView.Node>/,
    )
  })

  test("wraps the row itself when asChild is off", async () => {
    const output = await applyTransform(
      transform,
      wrap("const a = <TreeView.Item asChild={false}><b /></TreeView.Item>"),
    )
    expect(output).toMatch(/<TreeView.Cell>\s*<b \/>\s*<\/TreeView.Cell>/)
  })

  test("migrates the helper's types when it is the only v3 part", async () => {
    const output = await applyTransform(
      transform,
      wrap(`type A = TreeView.NodeProps
type B = React.ComponentProps<typeof TreeView.Node>
const a = <TreeView.Node render={renderRow} />`),
    )
    expect(output).toContain("type A = TreeView.NodesProps")
    expect(output).toContain("typeof TreeView.Nodes")
    expect(output).toContain("<TreeView.Nodes render={renderRow} />")
  })

  test("reports removed methods and renamed styles of the hooks", () => {
    const source = `
import { useListbox, useTreeViewContext, useTreeViewStyles } from "@chakra-ui/react"
const Row = () => {
  const tree = useTreeViewContext()
  const styles = useTreeViewStyles()
  const listbox = useListbox()
  return [tree.getItemProps(p), tree.getBranchControlProps(p), tree.getNodeProps(p), styles.item, listbox.getItemProps(p)]
}`
    expect(getWarnings(source)).toEqual([
      "`getItemProps` was removed.",
      "`getBranchControlProps` was removed.",
      "The `item` styles were renamed.",
    ])
  })

  test("reports flat imports", () => {
    expect(
      getWarnings(
        'import { TreeViewItem, TreeViewNode, TreeViewRoot } from "@chakra-ui/react"',
      ),
    ).toEqual(["`TreeViewItem` was renamed.", "`TreeViewNode` was renamed."])
  })
})
