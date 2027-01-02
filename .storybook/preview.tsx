import { withThemeByClassName } from "@storybook/addon-themes"
import type { Preview, ReactRenderer } from "@storybook/react-vite"
import React from "react"
import { ColorModeProvider } from "../apps/compositions/src/ui/color-mode"
import {
  ChakraProvider,
  createSystem,
  defaultConfig,
} from "../packages/react/src"
import "./panda.css"

const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      fonts: {
        heading: { value: "'Wix Madefor Text', sans-serif" },
        body: { value: "'Wix Madefor Text', sans-serif" },
        mono: { value: "Roboto Mono, monospace" },
      },
    },
  },
})

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        method: "alphabetical",
        order: [
          "Layout",
          "Typography",
          "Components",
          "Charts",
          "Rich Text Editor",
        ],
      },
    },
    actions: { disable: true },
    controls: { disable: true },
  },
  decorators: [
    withThemeByClassName<ReactRenderer>({
      defaultTheme: "light",
      themes: {
        light: "light",
        dark: "dark",
      },
    }),
    (Story, context) => {
      return (
        <ColorModeProvider
          forcedTheme={context.globals.theme}
          enableSystem={false}
        >
          <ChakraProvider value={system}>
            <Story />
          </ChakraProvider>
        </ColorModeProvider>
      )
    },
  ],
}

export default preview
