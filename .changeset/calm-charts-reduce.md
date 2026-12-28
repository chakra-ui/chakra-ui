---
"@chakra-ui/charts": patch
---

Fix `useChart` `getMin`/`getMax` throwing a `RangeError` on large data sets by reducing instead of spreading the data into `Math.min`/`Math.max`.
