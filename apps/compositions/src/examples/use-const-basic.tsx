"use client"

import { Button, Stack, Text, useConst } from "@chakra-ui/react"
import { useState } from "react"

export const UseConstBasic = () => {
  const [renders, setRenders] = useState(1)
  const createdOnRender = useConst(() => renders)

  return (
    <Stack align="flex-start" textStyle="sm">
      <Text>Value created on render {createdOnRender}</Text>
      <Text color="fg.muted">Rendered {renders} times</Text>
      <Button
        size="sm"
        variant="outline"
        onClick={() => setRenders(renders + 1)}
      >
        Re-render
      </Button>
    </Stack>
  )
}
