import react from "@vitejs/plugin-react"
import { resolve } from "path"
import { defineConfig } from "vite"

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^@chakra-ui\/react\/(css|jsx|recipes|tokens)$/,
        replacement: resolve("../../packages/react/styled-system/$1/index.js"),
      },
      {
        find: "@chakra-ui/react",
        replacement: resolve("../../packages/react/src"),
      },
    ],
  },
})
