"use client"

import { Box, Text, useElementRect } from "@chakra-ui/react"

export const UseElementRectBasic = () => {
  const { ref, rect } = useElementRect<HTMLDivElement>()

  return (
    <Box
      ref={ref}
      resize="horizontal"
      overflow="auto"
      width="64"
      minWidth="40"
      maxWidth="full"
      padding="4"
      borderWidth="1px"
      rounded="l2"
      textStyle="sm"
    >
      <Text>Drag the corner to resize.</Text>
      <Text color="fg.muted">
        {rect
          ? `${Math.round(rect.width)} × ${Math.round(rect.height)}`
          : "Measuring…"}
      </Text>
    </Box>
  )
}
