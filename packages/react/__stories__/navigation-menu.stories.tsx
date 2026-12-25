import type { Meta } from "@storybook/react-vite"
import { Box } from "../src"

export default {
  title: "Components / Navigation Menu",
  decorators: [
    (Story) => (
      <Box p="10" minH="sm">
        <Story />
      </Box>
    ),
  ],
} satisfies Meta

export { NavigationMenuBasic as Basic } from "compositions/examples/navigation-menu-basic"
export { NavigationMenuWithDefaultValue as DefaultValue } from "compositions/examples/navigation-menu-with-default-value"
export { NavigationMenuControlled as Controlled } from "compositions/examples/navigation-menu-controlled"
export { NavigationMenuVertical as Vertical } from "compositions/examples/navigation-menu-vertical"
export { NavigationMenuWithCurrentLink as CurrentLink } from "compositions/examples/navigation-menu-with-current-link"
export { NavigationMenuWithIndicator as Indicator } from "compositions/examples/navigation-menu-with-indicator"
export { NavigationMenuWithMedia as Media } from "compositions/examples/navigation-menu-with-media"
export { NavigationMenuWithoutViewport as WithoutViewport } from "compositions/examples/navigation-menu-without-viewport"
export { NavigationMenuClickToOpen as ClickToOpen } from "compositions/examples/navigation-menu-click-to-open"
export { NavigationMenuWithGroups as Groups } from "compositions/examples/navigation-menu-with-groups"
export { NavigationMenuWithRtl as Rtl } from "compositions/examples/navigation-menu-with-rtl"
export { NavigationMenuWithDelay as WithDelay } from "compositions/examples/navigation-menu-with-delay"
export { NavigationMenuWithVariants as Variants } from "compositions/examples/navigation-menu-with-variants"
export { NavigationMenuWithSizes as Sizes } from "compositions/examples/navigation-menu-with-sizes"
export { NavigationMenuCustomStyles as Customization } from "compositions/examples/navigation-menu-custom-styles"
