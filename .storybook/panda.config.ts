import { defineConfig } from "@pandacss/dev"
import preset from "../packages/panda-preset/src"

export default defineConfig({
  presets: [preset],
  // shares variables with the components still on Emotion
  prefix: { cssVar: "chakra" },
  include: [
    "./packages/react/src/components/**/*.{ts,tsx}",
    "./packages/react/__stories__/**/*.tsx",
    "./apps/compositions/src/**/*.tsx",
  ],
  // uses Emotion's `keyframes`, which Panda can't read
  exclude: ["**/sandbox.stories.tsx"],
  importMap: "@chakra-ui/react",
  // the examples pick these at runtime, where Panda can't see them
  staticCss: {
    css: [{ properties: { colorPalette: ["*"] } }],
    recipes: { button: ["*"], card: ["*"] },
  },
  outdir: "packages/react/styled-system",
  jsxFramework: "react",
  jsxFactory: "chakra",
})
