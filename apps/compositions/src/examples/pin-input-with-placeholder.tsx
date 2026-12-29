import { PinInput } from "@chakra-ui/react"

export const PinInputWithPlaceholder = () => {
  return (
    <PinInput.Root count={4}>
      <PinInput.HiddenInput />
      <PinInput.Control>
        <PinInput.Input index={0} placeholder="🥳" />
        <PinInput.Input index={1} placeholder="🥳" />
        <PinInput.Input index={2} placeholder="🥳" />
        <PinInput.Input index={3} placeholder="🥳" />
      </PinInput.Control>
    </PinInput.Root>
  )
}
