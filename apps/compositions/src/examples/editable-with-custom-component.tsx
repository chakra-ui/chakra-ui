"use client"

import { Editable, Input } from "@chakra-ui/react"
import { useState } from "react"

export const EditableWithCustomComponent = () => {
  const [value, setValue] = useState("Click to edit")
  return (
    <Editable.Root
      getValueText={() => value}
      onCommit={(e) => setValue(e.text)}
    >
      <Editable.Preview>{value}</Editable.Preview>
      <Editable.Input asChild>
        <Input />
      </Editable.Input>
    </Editable.Root>
  )
}
