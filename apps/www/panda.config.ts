import { defineConfig } from "@pandacss/dev"
import preset from "../../packages/panda-preset/src"

export default defineConfig({
  presets: [preset],
  // shares variables with the components still on Emotion, and the theme panel
  prefix: { cssVar: "chakra" },
  include: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "../compositions/src/**/*.tsx",
    "../../packages/react/src/components/**/*.{ts,tsx}",
  ],
  // the examples pick these at runtime, where Panda can't see them
  staticCss: {
    css: [{ properties: { colorPalette: ["*"] } }],
    recipes: { button: ["*"], card: ["*"] },
  },
  theme: {
    extend: {
      tokens: {
        fonts: {
          heading: { value: "var(--font-wix-madefor)" },
          body: { value: "var(--font-wix-madefor)" },
        },
      },
    },
  },
  outdir: "../../packages/react/styled-system",
  importMap: "@chakra-ui/react",
  jsxFramework: "react",
  jsxFactory: "chakra",
})
