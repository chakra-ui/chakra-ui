"use client"

import {
  Button,
  CloseButton,
  Dialog,
  Portal,
  useDisclosure,
} from "@chakra-ui/react"

export const UseDisclosureWithDialog = () => {
  const { open, onOpen, onClose } = useDisclosure()

  return (
    <>
      <Button variant="outline" size="sm" onClick={onOpen}>
        Open Dialog
      </Button>
      <Dialog.Root
        open={open}
        onOpenChange={({ open: nextOpen }) => (nextOpen ? onOpen() : onClose())}
      >
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Header>
                <Dialog.Title>Dialog Title</Dialog.Title>
              </Dialog.Header>
              <Dialog.Body>
                The dialog reads its open state from useDisclosure.
              </Dialog.Body>
              <Dialog.Footer>
                <Button variant="outline" onClick={onClose}>
                  Close
                </Button>
              </Dialog.Footer>
              <Dialog.CloseTrigger asChild>
                <CloseButton size="sm" />
              </Dialog.CloseTrigger>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </>
  )
}
