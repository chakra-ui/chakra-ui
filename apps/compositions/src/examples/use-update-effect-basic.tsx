"use client"

import { Button, Stack, Text, useUpdateEffect } from "@chakra-ui/react"
import { useState } from "react"

export const UseUpdateEffectBasic = () => {
  const [count, setCount] = useState(0)
  const [updates, setUpdates] = useState(0)

  useUpdateEffect(() => {
    setUpdates((prev) => prev + 1)
  }, [count])

  return (
    <Stack align="flex-start" textStyle="sm">
      <Text>Count: {count}</Text>
      <Text color="fg.muted">Effect ran {updates} times (not on mount)</Text>
      <Button size="sm" variant="outline" onClick={() => setCount(count + 1)}>
        Increment
      </Button>
    </Stack>
  )
}
