"use client"

import { Box, Button, Stack, useDisclosure } from "@chakra-ui/react"
import { useId } from "react"

export const UseDisclosureBasic = () => {
  const { open, onToggle } = useDisclosure()
  const detailsId = useId()

  return (
    <Stack align="flex-start">
      <Button
        variant="outline"
        size="sm"
        aria-controls={detailsId}
        aria-expanded={open}
        onClick={onToggle}
      >
        {open ? "Hide details" : "Show details"}
      </Button>
      <Box id={detailsId} hidden={!open} p="4" borderWidth="1px" rounded="l2">
        Additional details
      </Box>
    </Stack>
  )
}
