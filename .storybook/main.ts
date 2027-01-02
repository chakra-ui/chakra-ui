import pandacss from "@pandacss/dev/postcss"
import type { StorybookConfig } from "@storybook/react-vite"

const config: StorybookConfig = {
  stories: ["../packages/react/__stories__/*.stories.tsx"],
  addons: ["@storybook/addon-a11y", "@storybook/addon-themes"],
  framework: {
    name: "@storybook/react-vite",
    options: { builder: {} },
  },
  core: {
    disableTelemetry: true,
    disableProjectJson: true,
  },
  typescript: {
    reactDocgen: false,
  },
  viteFinal(config) {
    config.css = {
      postcss: {
        plugins: [
          pandacss({
            configPath: ".storybook/panda.config.ts",
            codegen: false,
          }),
        ],
      },
    }
    return config
  },
}

export default config
