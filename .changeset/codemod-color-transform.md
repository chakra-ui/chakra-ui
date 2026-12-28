---
"@chakra-ui/codemod": patch
---

Fix issue where the `color-transform` codemod wrapped the values of every object
in `{ value: ... }`, and wrapped theme tokens twice. It now only changes color
palettes.
