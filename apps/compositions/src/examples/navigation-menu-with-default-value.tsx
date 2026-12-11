"use client"

import { Box, NavigationMenu, Text } from "@chakra-ui/react"
import { LuChevronDown } from "react-icons/lu"

export const NavigationMenuWithDefaultValue = () => {
  return (
    <Box minH="sm">
      <NavigationMenu.Root defaultValue="features">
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
    </Box>
  )
}
