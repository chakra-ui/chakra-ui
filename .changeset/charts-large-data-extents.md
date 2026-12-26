---
"@chakra-ui/charts": patch
---

Fix `getMin`, `getMax` and `getValuePercent` in `useChart` throwing
`RangeError: Maximum call stack size exceeded` when the data has more than about
125,000 items.
