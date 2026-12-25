---
"@chakra-ui/react": patch
---

Fix `useAsyncList` and `useCommandCollection` staying in the loading state when
`load` is removed while a request is running.
