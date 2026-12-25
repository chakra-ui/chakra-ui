---
"@chakra-ui/cli": patch
---

Remove `update-notifier`, `ora` and `cli-welcome` to reduce the number of
installed packages. The CLI no longer shows a banner, a spinner or update
notices. Generated types are unchanged.
