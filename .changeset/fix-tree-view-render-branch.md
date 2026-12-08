---
"@chakra-ui/react": patch
---

Fix `TreeView.Node` ignoring the `renderBranch` prop. Branch nodes now use
`renderBranch` when it is given and fall back to `render` otherwise.
