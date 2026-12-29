"use client"

import { Editable } from "@chakra-ui/react"
import { useState } from "react"

export const EditableWithDoubleClick = () => {
  const [value, setValue] = useState("Double click to edit")
  return (
    <Editable.Root
      getValueText={() => value}
      onCommit={(e) => setValue(e.text)}
      activationMode="dblclick"
    >
      <Editable.Preview>{value}</Editable.Preview>
      <Editable.Input />
    </Editable.Root>
  )
}
