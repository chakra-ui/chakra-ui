"use client"

import { Editable } from "@chakra-ui/react"
import { useState } from "react"

export const EditableWithTextarea = () => {
  const [value, setValue] = useState("Click to edit")
  return (
    <Editable.Root
      getValueText={() => value}
      onCommit={(e) => setValue(e.text)}
    >
      <Editable.Preview minH="48px" alignItems="flex-start" width="full">
        {value}
      </Editable.Preview>
      <Editable.Textarea />
    </Editable.Root>
  )
}
