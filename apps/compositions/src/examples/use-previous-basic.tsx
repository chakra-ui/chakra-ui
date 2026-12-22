"use client"

import { Button, HStack, Stack, Text, usePrevious } from "@chakra-ui/react"
import { useState } from "react"

export const UsePreviousBasic = () => {
  const [count, setCount] = useState(0)
  const previous = usePrevious(count)

  return (
    <Stack align="flex-start" textStyle="sm">
      <HStack gap="4">
        <Text>Current: {count}</Text>
        <Text color="fg.muted">Previous: {previous ?? "none"}</Text>
      </HStack>
      <Button size="sm" variant="outline" onClick={() => setCount(count + 1)}>
        Increment
      </Button>
    </Stack>
  )
}
