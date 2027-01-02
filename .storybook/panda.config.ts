import { defineConfig } from "@pandacss/dev"
import preset from "../packages/panda-preset/src"

export default defineConfig({
  presets: [preset],
  include: [
    "./packages/react/src/components/**/*.{ts,tsx}",
    "./packages/react/__stories__/**/*.tsx",
    "./apps/compositions/src/**/*.tsx",
  ],
  // uses Emotion's `keyframes`, which Panda can't read
  exclude: ["**/sandbox.stories.tsx"],
  importMap: "@chakra-ui/react",
  outdir: "packages/react/styled-system",
  jsxFramework: "react",
  jsxFactory: "chakra",
})
