import { TreeView, createTreeCollection } from "@chakra-ui/react"
import { render } from "./core/render"

interface Node {
  id: string
  name: string
  children?: Node[]
}

const collection = createTreeCollection<Node>({
  nodeToValue: (node) => node.id,
  nodeToString: (node) => node.name,
  rootNode: {
    id: "ROOT",
    name: "",
    children: [
      {
        id: "src",
        name: "src",
        children: [{ id: "src/index.ts", name: "index.ts" }],
      },
      { id: "package.json", name: "package.json" },
    ],
  },
})

describe("TreeView", () => {
  it("renders branches with renderBranch when it is given", () => {
    const { getByTestId, queryByTestId } = render(
      <TreeView.Root collection={collection} defaultExpandedValue={["src"]}>
        <TreeView.Tree>
          <TreeView.Node
            render={({ node }) => (
              <TreeView.Item data-testid={`item-${node.id}`}>
                <TreeView.ItemText>{node.name}</TreeView.ItemText>
              </TreeView.Item>
            )}
            renderBranch={({ node }) => (
              <TreeView.BranchControl data-testid={`branch-${node.id}`}>
                <TreeView.BranchText>{node.name}</TreeView.BranchText>
              </TreeView.BranchControl>
            )}
          />
        </TreeView.Tree>
      </TreeView.Root>,
    )

    expect(getByTestId("branch-src")).toHaveTextContent("src")
    expect(queryByTestId("item-src")).toBeNull()
    expect(getByTestId("item-src/index.ts")).toHaveTextContent("index.ts")
    expect(getByTestId("item-package.json")).toHaveTextContent("package.json")
  })

  it("renders branches with render when renderBranch is not given", () => {
    const { getByTestId } = render(
      <TreeView.Root collection={collection}>
        <TreeView.Tree>
          <TreeView.Node
            render={({ node, nodeState }) =>
              nodeState.isBranch ? (
                <TreeView.BranchControl data-testid={`branch-${node.id}`}>
                  <TreeView.BranchText>{node.name}</TreeView.BranchText>
                </TreeView.BranchControl>
              ) : (
                <TreeView.Item data-testid={`item-${node.id}`}>
                  <TreeView.ItemText>{node.name}</TreeView.ItemText>
                </TreeView.Item>
              )
            }
          />
        </TreeView.Tree>
      </TreeView.Root>,
    )

    expect(getByTestId("branch-src")).toHaveTextContent("src")
    expect(getByTestId("item-package.json")).toHaveTextContent("package.json")
  })
})
