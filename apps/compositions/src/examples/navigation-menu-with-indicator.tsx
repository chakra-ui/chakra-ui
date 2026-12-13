import { Box, HStack, NavigationMenu, Stack, Text } from "@chakra-ui/react"
import { ChakraLogo } from "compositions/lib/chakra-logo"

export const NavigationMenuWithIndicator = () => {
  return (
    <Box minH="52">
      <HStack as="header" gap="6">
        <HStack gap="1.5" fontWeight="semibold">
          <ChakraLogo /> Chakra UI
        </HStack>

        <NavigationMenu.Root>
          <NavigationMenu.List>
            {items.map((item) => (
              <NavigationMenu.Item key={item.value} value={item.value}>
                <NavigationMenu.Trigger>{item.label}</NavigationMenu.Trigger>
                <NavigationMenu.Content>
                  <Stack gap="0" width="2xs">
                    {item.links.map((link) => (
                      <NavigationMenu.Link key={link} href="#">
                        <Text>{link}</Text>
                      </NavigationMenu.Link>
                    ))}
                  </Stack>
                </NavigationMenu.Content>
              </NavigationMenu.Item>
            ))}
            <NavigationMenu.Indicator />
          </NavigationMenu.List>

          <NavigationMenu.ViewportPositioner align="start">
            <NavigationMenu.Viewport />
          </NavigationMenu.ViewportPositioner>
        </NavigationMenu.Root>
      </HStack>
    </Box>
  )
}

const items = [
  { value: "learn", label: "Learn", links: ["Tutorials", "Courses"] },
  { value: "build", label: "Build", links: ["Templates", "Examples", "CLI"] },
  { value: "connect", label: "Connect", links: ["Discord", "GitHub"] },
]
