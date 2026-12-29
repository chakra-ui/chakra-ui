"use client"

import { TreeView, createTreeCollection, useTreeView } from "@chakra-ui/react"
import { LuFile, LuFolder } from "react-icons/lu"

export const TreeViewWithStore = () => {
  const store = useTreeView({
    collection,
    defaultExpandedValue: [],
  })

  return (
    <TreeView.RootProvider value={store}>
      <TreeView.Label>Tree</TreeView.Label>
      <pre>{JSON.stringify(store.expandedValue)}</pre>
      <TreeView.Tree>
        <TreeView.Nodes<Node>
          indentGuide={<TreeView.IndentGuide />}
          render={({ node }) =>
            node.children ? (
              <TreeView.Node>
                <TreeView.Cell>
                  <LuFolder />
                  <TreeView.NodeText>{node.name}</TreeView.NodeText>
                </TreeView.Cell>
              </TreeView.Node>
            ) : (
              <TreeView.Node>
                <TreeView.Cell>
                  <LuFile />
                  <TreeView.NodeText>{node.name}</TreeView.NodeText>
                </TreeView.Cell>
              </TreeView.Node>
            )
          }
        />
      </TreeView.Tree>
    </TreeView.RootProvider>
  )
}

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
        id: "node_modules",
        name: "node_modules",
        children: [
          { id: "node_modules/zag-js", name: "zag-js" },
          { id: "node_modules/pandacss", name: "panda" },
          {
            id: "node_modules/@types",
            name: "@types",
            children: [
              { id: "node_modules/@types/react", name: "react" },
              { id: "node_modules/@types/react-dom", name: "react-dom" },
            ],
          },
        ],
      },
      {
        id: "src",
        name: "src",
        children: [
          { id: "src/app.tsx", name: "app.tsx" },
          { id: "src/index.ts", name: "index.ts" },
        ],
      },
      { id: "panda.config", name: "panda.config.ts" },
      { id: "package.json", name: "package.json" },
      { id: "renovate.json", name: "renovate.json" },
      { id: "readme.md", name: "README.md" },
    ],
  },
})
