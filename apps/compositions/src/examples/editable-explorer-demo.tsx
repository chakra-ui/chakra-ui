"use client"

import { Editable, HStack, IconButton, Text, VStack } from "@chakra-ui/react"
import { useState } from "react"
import { LuCheck, LuPencilLine, LuX } from "react-icons/lu"

export const EditableExplorerDemo = () => {
  const [value, setValue] = useState("Click to edit")
  return (
    <VStack p="6" maxW="600px" mx="auto" gap="6" align="stretch">
      <Editable.Root
        getValueText={() => value}
        onCommit={(e) => setValue(e.text)}
        defaultEditingValue=""
      >
        <VStack align="stretch" gap="3">
          <Editable.Label>
            <Text fontSize="sm" color="fg.muted">
              Editable Label
            </Text>
          </Editable.Label>

          <Editable.Area>
            <Editable.Preview p="2" minH="40px">
              {value}
            </Editable.Preview>
          </Editable.Area>

          <Editable.Textarea
            placeholder="Editable textarea"
            minH="80px"
            border={"1px solid"}
            borderColor="fg.muted"
            p="2"
          />

          <Editable.Control>
            <HStack justify="flex-end" gap="2">
              <Editable.EditTrigger asChild>
                <IconButton size="sm" aria-label="Edit">
                  <LuPencilLine />
                </IconButton>
              </Editable.EditTrigger>
              <Editable.CancelTrigger asChild>
                <IconButton size="sm" aria-label="Cancel">
                  <LuX />
                </IconButton>
              </Editable.CancelTrigger>
              <Editable.SubmitTrigger asChild>
                <IconButton size="sm" aria-label="Submit">
                  <LuCheck />
                </IconButton>
              </Editable.SubmitTrigger>
            </HStack>
          </Editable.Control>
        </VStack>
      </Editable.Root>
    </VStack>
  )
}
