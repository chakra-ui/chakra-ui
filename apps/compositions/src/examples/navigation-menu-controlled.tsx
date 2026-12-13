"use client"

import { Code, HStack, NavigationMenu, Stack, Text } from "@chakra-ui/react"
import { ChakraLogo } from "compositions/lib/chakra-logo"
import { useState } from "react"

export const NavigationMenuControlled = () => {
  const [value, setValue] = useState("")
  return (
    <Stack gap="4" align="flex-start" minH="52">
      <Code>value: {JSON.stringify(value)}</Code>
      <HStack as="header" gap="6">
        <HStack gap="1.5" fontWeight="semibold">
          <ChakraLogo /> Chakra UI
        </HStack>

        <NavigationMenu.Root
          value={value}
          onValueChange={(e) => setValue(e.value)}
        >
          <NavigationMenu.List>
            <NavigationMenu.Item value="features">
              <NavigationMenu.Trigger>
                Features <NavigationMenu.TriggerIndicator />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  <NavigationMenu.Link href="#">
                    <Stack gap="0.5">
                      <Text fontWeight="medium">Dashboards</Text>
                      <Text color="fg.muted">
                        See every metric in one place
                      </Text>
                    </Stack>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Stack gap="0.5">
                      <Text fontWeight="medium">Alerts</Text>
                      <Text color="fg.muted">Know when numbers move</Text>
                    </Stack>
                  </NavigationMenu.Link>
                </Stack>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            <NavigationMenu.Item value="company">
              <NavigationMenu.Trigger>
                Company <NavigationMenu.TriggerIndicator />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  <NavigationMenu.Link href="#">
                    <Stack gap="0.5">
                      <Text fontWeight="medium">About</Text>
                      <Text color="fg.muted">Who we are</Text>
                    </Stack>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Stack gap="0.5">
                      <Text fontWeight="medium">Careers</Text>
                      <Text color="fg.muted">We're hiring</Text>
                    </Stack>
                  </NavigationMenu.Link>
                </Stack>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          </NavigationMenu.List>

          <NavigationMenu.ViewportPositioner align="start">
            <NavigationMenu.Viewport />
          </NavigationMenu.ViewportPositioner>
        </NavigationMenu.Root>
      </HStack>
    </Stack>
  )
}
