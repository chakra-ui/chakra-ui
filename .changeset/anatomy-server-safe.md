---
"@chakra-ui/react": patch
---

Fix `extendWith is not a function` when importing the theme (`defaultSystem`,
`createSystem`) from a server component. Anatomies are now built locally instead
of imported from Ark's client-only modules.
