---
"@chakra-ui/charts": patch
---

- **useChart**: Fix `sort` reordering the `data` array passed in, which also
  threw on read-only data and kept the order after `sort` was removed.
- **useChart**: Fix legend and tooltip items reusing the color of an earlier
  item when the series has no `color`.
