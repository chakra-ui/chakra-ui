---
"@chakra-ui/react": patch
---

Fix `useMediaQuery` continuing to listen to the previous window when `getWindow`
changes and the queries stay the same.
