"use client"

import { Code, Text, useBreakpoint } from "@chakra-ui/react"

export const UseBreakpointBasic = () => {
  const breakpoint = useBreakpoint()

  return (
    <Text textStyle="sm">
      Current breakpoint: <Code>{breakpoint}</Code>
    </Text>
  )
}
