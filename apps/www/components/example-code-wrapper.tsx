"use client"

import { type HTMLChakraProps, chakra } from "@chakra-ui/react"

interface CodeWrapperProps extends HTMLChakraProps<"div"> {}

export const ExampleCodeWrapper = (props: CodeWrapperProps) => {
  const { children, maxHeight, bg, px = "6", py = "6", ...rest } = props
  return (
    <chakra.div
      height="100%"
      overflow="auto"
      colorScheme="dark"
      pos="relative"
      {...rest}
      css={{
        "& pre": {
          px,
          py,
          maxHeight,
          overflow: "auto",
          my: "0",
          bg,
        },
      }}
    >
      {children}
    </chakra.div>
  )
}
