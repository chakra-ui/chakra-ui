"use client"

import { Editable } from "@chakra-ui/react"
import { useState } from "react"

export const EditableDisabled = () => {
  const [value, setValue] = useState("Click to edit")
  return (
    <Editable.Root
      disabled
      getValueText={() => value}
      onCommit={(e) => setValue(e.text)}
    >
      <Editable.Preview opacity={0.5} cursor="not-allowed">
        {value}
      </Editable.Preview>
      <Editable.Input />
    </Editable.Root>
  )
}
