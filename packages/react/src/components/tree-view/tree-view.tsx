"use client"

import {
  TreeView as ArkTreeView,
  type Assign,
  type TreeNode,
  useTreeViewContext,
} from "@ark-ui/react"
import type React from "react"
import {
  type HTMLChakraProps,
  type SlotRecipeProps,
  type UnstyledProp,
  createSlotRecipeContext,
} from "../../styled-system"

////////////////////////////////////////////////////////////////////////////////////

const {
  withProvider,
  withContext,
  useStyles: useTreeViewStyles,
  PropsProvider,
} = createSlotRecipeContext({ key: "treeView" })

export { useTreeViewStyles }

////////////////////////////////////////////////////////////////////////////////////

export interface TreeViewRootProviderBaseProps
  extends
    Assign<
      ArkTreeView.RootProviderBaseProps<TreeNode>,
      SlotRecipeProps<"treeView">
    >,
    UnstyledProp {}

export interface TreeViewRootProviderProps extends HTMLChakraProps<
  "div",
  TreeViewRootProviderBaseProps
> {}

export const TreeViewRootProvider = withProvider<
  HTMLDivElement,
  TreeViewRootProviderProps
>(ArkTreeView.RootProvider, "root", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface TreeViewRootBaseProps
  extends
    Assign<ArkTreeView.RootBaseProps<TreeNode>, SlotRecipeProps<"treeView">>,
    UnstyledProp {}

export interface TreeViewRootProps extends HTMLChakraProps<
  "div",
  TreeViewRootBaseProps
> {}

export const TreeViewRoot = withProvider<HTMLDivElement, TreeViewRootProps>(
  ArkTreeView.Root,
  "root",
  { forwardAsChild: true },
)

////////////////////////////////////////////////////////////////////////////////////

export const TreeViewPropsProvider = PropsProvider as React.Provider<
  ArkTreeView.RootBaseProps<TreeNode>
>

////////////////////////////////////////////////////////////////////////////////////

export interface TreeViewNodeProps
  extends HTMLChakraProps<"div", ArkTreeView.NodeBaseProps>, UnstyledProp {}

export const TreeViewNode = withContext<HTMLDivElement, TreeViewNodeProps>(
  ArkTreeView.Node,
  "node",
  { forwardAsChild: true },
)

////////////////////////////////////////////////////////////////////////////////////

export interface TreeViewCellProps
  extends HTMLChakraProps<"div", ArkTreeView.CellBaseProps>, UnstyledProp {}

export const TreeViewCell = withContext<HTMLDivElement, TreeViewCellProps>(
  ArkTreeView.Cell,
  "cell",
  { forwardAsChild: true },
)

////////////////////////////////////////////////////////////////////////////////////

export interface TreeViewNodeGroupProps
  extends
    HTMLChakraProps<"div", ArkTreeView.NodeGroupBaseProps>,
    UnstyledProp {}

export const TreeViewNodeGroup = withContext<
  HTMLDivElement,
  TreeViewNodeGroupProps
>(ArkTreeView.NodeGroup, "nodeGroup", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface TreeViewNodeGroupContentProps
  extends
    HTMLChakraProps<"div", ArkTreeView.NodeGroupContentBaseProps>,
    UnstyledProp {}

export const TreeViewNodeGroupContent = withContext<
  HTMLDivElement,
  TreeViewNodeGroupContentProps
>(ArkTreeView.NodeGroupContent, "nodeGroupContent", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface TreeViewNodeExpandTriggerProps
  extends
    HTMLChakraProps<"div", ArkTreeView.NodeExpandTriggerBaseProps>,
    UnstyledProp {}

export const TreeViewNodeExpandTrigger = withContext<
  HTMLDivElement,
  TreeViewNodeExpandTriggerProps
>(ArkTreeView.NodeExpandTrigger, "nodeExpandTrigger", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface TreeViewNodeIndicatorProps
  extends
    HTMLChakraProps<"div", ArkTreeView.NodeIndicatorBaseProps>,
    UnstyledProp {}

export const TreeViewNodeIndicator = withContext<
  HTMLDivElement,
  TreeViewNodeIndicatorProps
>(ArkTreeView.NodeIndicator, "nodeIndicator", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface TreeViewNodeTextProps
  extends
    HTMLChakraProps<"span", ArkTreeView.NodeTextBaseProps>,
    UnstyledProp {}

export const TreeViewNodeText = withContext<
  HTMLSpanElement,
  TreeViewNodeTextProps
>(ArkTreeView.NodeText, "nodeText", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface TreeViewNodeRenameInputProps
  extends
    HTMLChakraProps<"input", ArkTreeView.NodeRenameInputBaseProps>,
    UnstyledProp {}

export const TreeViewNodeRenameInput = withContext<
  HTMLInputElement,
  TreeViewNodeRenameInputProps
>(ArkTreeView.NodeRenameInput, "nodeRenameInput", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface TreeViewIndentGuideProps
  extends
    HTMLChakraProps<"div", ArkTreeView.IndentGuideBaseProps>,
    UnstyledProp {}

export const TreeViewIndentGuide = withContext<
  HTMLDivElement,
  TreeViewIndentGuideProps
>(ArkTreeView.IndentGuide, "indentGuide", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface TreeViewLabelProps
  extends HTMLChakraProps<"label", ArkTreeView.LabelBaseProps>, UnstyledProp {}

export const TreeViewLabel = withContext<HTMLLabelElement, TreeViewLabelProps>(
  ArkTreeView.Label,
  "label",
  { forwardAsChild: true },
)

////////////////////////////////////////////////////////////////////////////////////

export interface TreeViewTreeProps
  extends HTMLChakraProps<"div", ArkTreeView.TreeBaseProps>, UnstyledProp {}

export const TreeViewTree = withContext<HTMLDivElement, TreeViewTreeProps>(
  ArkTreeView.Tree,
  "tree",
  { forwardAsChild: true },
)

////////////////////////////////////////////////////////////////////////////////////

export interface TreeViewNodeCheckboxProps
  extends
    HTMLChakraProps<"div", ArkTreeView.NodeCheckboxBaseProps>,
    UnstyledProp {}

export const TreeViewNodeCheckbox = withContext<
  HTMLDivElement,
  TreeViewNodeCheckboxProps
>(ArkTreeView.NodeCheckbox, "nodeCheckbox", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface TreeViewNodesRenderProps<T = TreeNode> {
  node: T
  indexPath: number[]
  nodeState: ArkTreeView.NodeState
}

export interface TreeViewNodesProps<T = TreeNode> {
  indentGuide?: React.ReactElement
  render: (props: TreeViewNodesRenderProps<T>) => React.ReactNode
  renderBranch?: (props: TreeViewNodesRenderProps<T>) => React.ReactNode
  groupProps?: TreeViewNodeGroupProps
  groupContentProps?: TreeViewNodeGroupContentProps
}

export function TreeViewNodes<T extends TreeNode = TreeNode>(
  props: TreeViewNodesProps<T>,
): React.ReactNode {
  const { render, renderBranch, indentGuide, groupProps, groupContentProps } =
    props
  const tree = useTreeViewContext()

  const renderNode = (node: T, indexPath: number[]) => (
    <ArkTreeView.NodeProvider
      key={indexPath.join(".")}
      node={node}
      indexPath={indexPath}
    >
      <ArkTreeView.NodeContext>
        {(nodeState) => {
          if (!nodeState.isBranch) return render({ node, indexPath, nodeState })
          return (
            <TreeViewNodeGroup {...groupProps}>
              {(renderBranch ?? render)({ node, indexPath, nodeState })}
              <TreeViewNodeGroupContent {...groupContentProps}>
                {indentGuide}
                {tree.collection
                  .getNodeChildren(node)
                  .map((child, index) =>
                    renderNode(child as T, [...indexPath, index]),
                  )}
              </TreeViewNodeGroupContent>
            </TreeViewNodeGroup>
          )
        }}
      </ArkTreeView.NodeContext>
    </ArkTreeView.NodeProvider>
  )

  return (
    <>
      {tree.collection
        .getNodeChildren(tree.collection.rootNode)
        .map((node, index) => renderNode(node as T, [index]))}
    </>
  )
}
