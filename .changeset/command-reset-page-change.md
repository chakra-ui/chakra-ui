---
"@chakra-ui/react": patch
---

Fix `useCommandCollection` not calling `onPageChange` when `reset` changes the
page, including when `Command.Dialog` resets it on close.
