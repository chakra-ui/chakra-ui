/// <reference types="vitest" />
import { resolve } from "path"
import { defineConfig } from "vite"
import { defaultExclude } from "vitest/config"

export default defineConfig({
  resolve: {
    alias: [
      {
        find: /^@chakra-ui\/react\/(css|jsx|recipes|tokens)$/,
        replacement: resolve("packages/react/styled-system/$1/index.js"),
      },
      { find: "@chakra-ui/react", replacement: resolve("packages/react/src") },
      {
        find: "@chakra-ui/charts",
        replacement: resolve("packages/charts/src"),
      },
      { find: "compositions", replacement: resolve("apps/compositions/src") },
    ],
  },
  test: {
    globals: true,
    watch: false,
    environment: "jsdom",
    include: ["**/*test.{ts,tsx}"],
    exclude: [...defaultExclude, "**/dist/**", "**/.claude/**"],
    setupFiles: ["vitest.setup.ts"],
    coverage: {
      include: ["packages"],
    },
    benchmark: {
      include: ["**/*.bench.{ts,tsx}"],
      exclude: [...defaultExclude, "**/dist/**", "**/.claude/**"],
    },
  },
})
