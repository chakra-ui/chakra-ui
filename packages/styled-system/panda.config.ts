import preset from "@chakra-ui/panda-preset"
import { defineConfig } from "@pandacss/dev"

export default defineConfig({
  presets: [preset],
  include: [],
  outdir: "dist",
  forceImportExtension: true,
  jsxFramework: "react",
  jsxFactory: "chakra",
})
