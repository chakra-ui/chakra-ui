import { defineConfig } from "@pandacss/dev"
import preset from "../panda-preset/src"

export default defineConfig({
  presets: [preset],
  include: [],
  outdir: "styled-system",
  importMap: "@chakra-ui/react",
  forceImportExtension: true,
  jsxFramework: "react",
  jsxFactory: "chakra",
})
