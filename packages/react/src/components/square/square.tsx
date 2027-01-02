"use client"

import { forwardRef } from "react"
import { type HTMLChakraProps, chakra } from "../../styled-system"

export interface SquareProps extends HTMLChakraProps<"div"> {
  /**
   * The size (width and height) of the square
   */
  size?: HTMLChakraProps<"div">["boxSize"] | undefined
}

export const Square = forwardRef<HTMLDivElement, SquareProps>(
  function Square(props, ref) {
    const { size, ...rest } = props

    return (
      <chakra.div
        {...rest}
        ref={ref}
        boxSize={size}
        css={[
          {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            flexGrow: 0,
          },
          props.css,
        ]}
      />
    )
  },
)

Square.displayName = "Square"
