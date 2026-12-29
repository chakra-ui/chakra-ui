"use client"

import { Flex, isDismissedFromInside } from "@chakra-ui/react"
import { InfoTip } from "compositions/ui/toggle-tip"

export const ToggleTipCloseOnInteractOutside = () => {
  return (
    <Flex justify="center">
      <InfoTip
        dismissable={isDismissedFromInside}
        content="This is some additional information."
      />
    </Flex>
  )
}
