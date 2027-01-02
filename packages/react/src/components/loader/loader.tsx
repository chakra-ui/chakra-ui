import { type HTMLChakraProps, chakra } from "@chakra-ui/react/jsx"
import { spinner as spinnerRecipe } from "@chakra-ui/react/recipes"
import * as React from "react"

const Spinner = chakra("span", spinnerRecipe)

export interface LoaderProps extends HTMLChakraProps<"span"> {
  /**
   * Whether the loader is visible
   * @default true
   */
  visible?: boolean | undefined
  /**
   * The spinner to display when loading
   */
  spinner?: React.ReactNode | undefined
  /**
   * The placement of the spinner
   * @default "start"
   */
  spinnerPlacement?: "start" | "end" | undefined
  /**
   * The text to display when loading
   */
  text?: React.ReactNode | undefined
}

export const Loader = React.forwardRef<HTMLSpanElement, LoaderProps>(
  function Loader(props, ref) {
    const {
      spinner = (
        <Spinner size="inherit" borderWidth="0.125em" color="inherit" />
      ),
      spinnerPlacement = "start",
      children,
      text,
      visible = true,
      ...rest
    } = props

    if (!visible) return children

    if (text) {
      return (
        <chakra.span ref={ref} display="contents" {...rest}>
          {spinnerPlacement === "start" && spinner}
          {text}
          {spinnerPlacement === "end" && spinner}
        </chakra.span>
      )
    }

    if (spinner) {
      return (
        <chakra.span ref={ref} display="contents" {...rest}>
          <chakra.span
            display="inline-flex"
            position="absolute"
            alignItems="center"
            justifyContent="center"
            insetStart="50%"
            top="50%"
            translate="-50% -50%"
            _rtl={{ translate: "50% -50%" }}
          >
            {spinner}
          </chakra.span>
          <chakra.span visibility="hidden" display="contents">
            {children}
          </chakra.span>
        </chakra.span>
      )
    }

    return (
      <chakra.span ref={ref} display="contents" {...rest}>
        {children}
      </chakra.span>
    )
  },
)

Loader.displayName = "Loader"
