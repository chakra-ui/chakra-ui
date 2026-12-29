"use client"

import { Editable } from "@chakra-ui/react"
import { useState } from "react"

export const EditableBasic = () => {
  const [value, setValue] = useState("Click to edit")
  return (
    <Editable.Root
      textAlign="start"
      getValueText={() => value}
      onCommit={(e) => setValue(e.text)}
    >
      <Editable.Preview>{value}</Editable.Preview>
      <Editable.Input />
    </Editable.Root>
  )
}
