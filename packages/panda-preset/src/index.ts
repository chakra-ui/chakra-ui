import { animationStyles } from "./animation-styles"
import { breakpoints } from "./breakpoints"
import { conditions } from "./conditions"
import { definePreset } from "./def"
import { globalCss } from "./global-css"
import { keyframes } from "./keyframes"
import { layerStyles } from "./layer-styles"
import { recipes } from "./recipes"
import { semanticTokens } from "./semantic-tokens"
import { slotRecipes } from "./slot-recipes"
import { textStyles } from "./text-styles"
import { tokens } from "./tokens"
import { utilities } from "./utilities"

export default definePreset({
  name: "@chakra-ui/panda-preset",
  globalCss,
  theme: {
    breakpoints,
    keyframes,
    tokens,
    semanticTokens,
    recipes: {
      ...recipes,
      button: {
        ...recipes.button,
        // every component that takes the button's variants
        jsx: ["Button", "ButtonGroup", "CloseButton", "IconButton"],
      },
    },
    slotRecipes,
    textStyles,
    layerStyles,
    animationStyles,
  },
  utilities: {
    extend: utilities,
  },
  conditions: {
    extend: conditions,
  },
})
