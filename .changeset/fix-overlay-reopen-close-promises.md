---
"@chakra-ui/react": patch
---

Fix `createOverlay` leaving promises pending. Calling `open` for an id that is
already registered now resolves the earlier `open`, `close` and `waitForExit`
promises with `undefined`, and calling `close` twice before the exit finishes
now resolves both `close` promises when it does.
