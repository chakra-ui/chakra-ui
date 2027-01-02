import { type PolymorphicProps, ark } from "@ark-ui/react/factory"
import { type HTMLChakraProps, chakra } from "@chakra-ui/react/jsx"
import type { JSX } from "react"

export interface BoxProps extends HTMLChakraProps<"div">, PolymorphicProps {}

/**
 * Box is the most abstract component on top of which other chakra
 * components are built. It renders a `div` element by default.
 *
 * @see Docs https://chakra-ui.com/docs/components/box
 */
export const Box: {
  (props: BoxProps): JSX.Element
  displayName?: string | undefined
} = chakra(ark.div)

Box.displayName = "Box"
