---
"@chakra-ui/react": patch
---

Fix `useAsyncList` leaving a pending `loadMore` request running when the
component unmounts.
