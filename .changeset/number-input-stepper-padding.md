---
"@chakra-ui/react": patch
"@chakra-ui/panda-preset": patch
---

- **NumberInput**: Fix long values running under the increment and decrement
  buttons. The input now reserves room for the buttons at every size and
  variant, in both LTR and RTL.
