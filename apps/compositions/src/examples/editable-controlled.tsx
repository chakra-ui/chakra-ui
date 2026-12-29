"use client"

import { Button, Editable, Stack } from "@chakra-ui/react"
import { useState } from "react"

export const EditableControlled = () => {
  const [name, setName] = useState("")
  const [editingValue, setEditingValue] = useState<string | null>(null)
  return (
    <Stack align="flex-start">
      <Editable.Root
        getValueText={() => name}
        onCommit={(e) => setName(e.text)}
        editingValue={editingValue}
        onEditingValueChange={(e) => setEditingValue(e.editingValue)}
      >
        <Editable.Preview>{name || "Click to edit"}</Editable.Preview>
        <Editable.Input placeholder="Click to edit" />
      </Editable.Root>
      <Button size="sm" variant="outline" onClick={() => setEditingValue("")}>
        Start editing
      </Button>
    </Stack>
  )
}
