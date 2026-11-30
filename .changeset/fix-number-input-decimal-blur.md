---
"@chakra-ui/react": patch
"@chakra-ui/hooks": patch
---

Fixed an issue where `NumberInput` unexpectedly stripped trailing decimal points
(e.g. `1.`, `0.`) or trailing decimal zeroes (e.g. `1.0`, `1.00`, `10.50`) on
blur when no explicit `precision` is set.
