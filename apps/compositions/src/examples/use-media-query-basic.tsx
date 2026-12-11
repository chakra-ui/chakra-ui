"use client"

import { Badge, HStack, Stack, Text, useMediaQuery } from "@chakra-ui/react"

export const UseMediaQueryBasic = () => {
  const [isWide, prefersReducedMotion] = useMediaQuery([
    "(min-width: 768px)",
    "(prefers-reduced-motion: reduce)",
  ])

  return (
    <Stack textStyle="sm">
      <HStack>
        <Text>Wider than 768px</Text>
        <Badge>{String(isWide)}</Badge>
      </HStack>
      <HStack>
        <Text>Prefers reduced motion</Text>
        <Badge>{String(prefersReducedMotion)}</Badge>
      </HStack>
    </Stack>
  )
}
