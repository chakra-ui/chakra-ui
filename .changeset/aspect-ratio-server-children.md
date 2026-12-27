---
"@chakra-ui/react": patch
---

Fix `AspectRatio` throwing
`React.Children.only expected to receive a single React element child` when
rendered from a server component in development.
