"use client"

import { Button, Stack, chakra } from "@chakra-ui/react"
import { useColorMode, useColorModeValue } from "compositions/ui/color-mode"

export const ColorModeValue = () => {
  const { toggleColorMode } = useColorMode()

  const bg = useColorModeValue("red.500", "red.200")
  const color = useColorModeValue("white", "gray.800")

  return (
    <Stack align="flex-start" gap="4">
      <chakra.div p="2" bg={bg} color={color}>
        This box&apos;s style will change based on the color mode.
      </chakra.div>
      <Button variant="outline" size="sm" onClick={toggleColorMode}>
        Toggle Mode
      </Button>
    </Stack>
  )
}
