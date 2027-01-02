import { defineConfig } from "@pandacss/dev"
import preset from "../panda-preset/src"

export default defineConfig({
  presets: [preset],
  // components that render Panda styles; add each one as it moves off Emotion
  include: ["src/components/{box,button,card,date-picker,loader}/*.{ts,tsx}"],
  outdir: "styled-system",
  importMap: "@chakra-ui/react",
  forceImportExtension: true,
  jsxFramework: "react",
  jsxFactory: "chakra",
})
