"use client"

import { Code, Editable, Stack, useEditable } from "@chakra-ui/react"
import { useState } from "react"

export const EditableWithStore = () => {
  const [value, setValue] = useState("Click to edit")
  const editable = useEditable({
    getValueText: () => value,
    onCommit: (e) => setValue(e.text),
  })

  return (
    <Stack align="flex-start">
      <Editable.RootProvider value={editable}>
        <Editable.Preview>{value}</Editable.Preview>
        <Editable.Input />
      </Editable.RootProvider>
      <Code>{editable.editing ? "editing" : "not editing"}</Code>
    </Stack>
  )
}
