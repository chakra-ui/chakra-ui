"use client"

import { Code, NavigationMenu, Stack, Text } from "@chakra-ui/react"
import { useState } from "react"
import { LuChevronDown } from "react-icons/lu"

export const NavigationMenuControlled = () => {
  const [value, setValue] = useState("")
  return (
    <Stack gap="4" align="flex-start">
      <Code>value: {JSON.stringify(value)}</Code>
      <NavigationMenu.Root
        minH="sm"
        value={value}
        onValueChange={(e) => setValue(e.value)}
      >
        <NavigationMenu.List>
          {["features", "company"].map((item) => (
            <NavigationMenu.Item key={item} value={item}>
              <NavigationMenu.Trigger textTransform="capitalize">
                {item} <LuChevronDown />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Text width="2xs" p="2">
                  Content for {item}
                </Text>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          ))}
        </NavigationMenu.List>
        <NavigationMenu.ViewportPositioner align="start">
          <NavigationMenu.Viewport />
        </NavigationMenu.ViewportPositioner>
      </NavigationMenu.Root>
    </Stack>
  )
}
