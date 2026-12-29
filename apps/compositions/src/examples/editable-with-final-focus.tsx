"use client"

import { Editable, Input, Stack } from "@chakra-ui/react"
import { useRef, useState } from "react"

export const EditableWithFinalFocus = () => {
  const [value, setValue] = useState("Final fantasy")
  const ref = useRef<HTMLInputElement | null>(null)

  return (
    <Stack>
      <Editable.Root
        finalFocusEl={() => ref.current}
        getValueText={() => value}
        onCommit={(e) => setValue(e.text)}
      >
        <Editable.Preview>{value}</Editable.Preview>
        <Editable.Input />
        <Editable.Control>
          <Editable.EditTrigger>Edit</Editable.EditTrigger>
          <Editable.CancelTrigger>Cancel</Editable.CancelTrigger>
          <Editable.SubmitTrigger>Submit</Editable.SubmitTrigger>
        </Editable.Control>
      </Editable.Root>

      <Input placeholder="Placeholder" ref={ref} />
    </Stack>
  )
}
