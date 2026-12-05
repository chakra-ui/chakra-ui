---
"@chakra-ui/react": patch
---

Fix `CodeBlock` dropping the indentation of the first line. Only the blank lines
around the code and its trailing whitespace are trimmed.
