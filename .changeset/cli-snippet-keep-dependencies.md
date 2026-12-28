---
"@chakra-ui/cli": patch
---

Fix `snippet add` overwriting existing files that the added snippet depends on,
such as `close-button` for `dialog`, without `--force`.
