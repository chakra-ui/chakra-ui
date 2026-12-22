"use client"

import {
  HStack,
  IconButton,
  Stack,
  Text,
  useControllableState,
} from "@chakra-ui/react"
import { useState } from "react"
import { LuMinus, LuPlus } from "react-icons/lu"

interface CounterProps {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
}

const Counter = (props: CounterProps) => {
  const [count, setCount] = useControllableState({
    value: props.value,
    defaultValue: props.defaultValue ?? 0,
    onChange: props.onValueChange,
  })

  return (
    <HStack>
      <IconButton
        aria-label="Decrease"
        size="xs"
        variant="outline"
        onClick={() => setCount((prev) => prev - 1)}
      >
        <LuMinus />
      </IconButton>
      <Text minW="8" textAlign="center">
        {count}
      </Text>
      <IconButton
        aria-label="Increase"
        size="xs"
        variant="outline"
        onClick={() => setCount((prev) => prev + 1)}
      >
        <LuPlus />
      </IconButton>
    </HStack>
  )
}

export const UseControllableStateBasic = () => {
  const [value, setValue] = useState(10)

  return (
    <Stack gap="4" textStyle="sm">
      <Stack gap="1">
        <Text color="fg.muted">Uncontrolled</Text>
        <Counter defaultValue={0} />
      </Stack>
      <Stack gap="1">
        <Text color="fg.muted">Controlled (parent value: {value})</Text>
        <Counter value={value} onValueChange={setValue} />
      </Stack>
    </Stack>
  )
}
