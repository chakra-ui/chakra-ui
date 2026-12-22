import type { Meta } from "@storybook/react-vite"
import { Box } from "../src"

export default {
  title: "Components / Tour",
  decorators: [
    (Story) => (
      <Box p="10">
        <Story />
      </Box>
    ),
  ],
} satisfies Meta

export { TourBasic as Basic } from "compositions/examples/tour-basic"
export { TourWithStepTypes as StepTypes } from "compositions/examples/tour-with-step-types"
export { TourWithPlacement as Placement } from "compositions/examples/tour-with-placement"
export { TourWithSpotlight as Spotlight } from "compositions/examples/tour-with-spotlight"
export { TourPreventInteraction as PreventInteraction } from "compositions/examples/tour-prevent-interaction"
export { TourWithCustomContent as CustomContent } from "compositions/examples/tour-with-custom-content"
export { TourWithCustomActions as CustomActions } from "compositions/examples/tour-with-custom-actions"
export { TourWaitForAction as WaitForAction } from "compositions/examples/tour-wait-for-action"
export { TourAsyncStep as AsyncStep } from "compositions/examples/tour-async-step"
export { TourStartAtStep as StartAtStep } from "compositions/examples/tour-start-at-step"
export { TourWithTranslations as Translations } from "compositions/examples/tour-with-translations"
export { TourWithPopup as Popup } from "compositions/examples/tour-with-popup"
export { TourWithScrollContainer as ScrollContainer } from "compositions/examples/tour-with-scroll-container"
