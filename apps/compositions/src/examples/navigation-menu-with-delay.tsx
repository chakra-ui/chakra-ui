import { Box, HStack, NavigationMenu, Stack, Text } from "@chakra-ui/react"
import { ChakraLogo } from "compositions/lib/chakra-logo"
import { LuChevronDown } from "react-icons/lu"

export const NavigationMenuWithDelay = () => {
  return (
    <Box minH="52">
      <HStack as="header" gap="6">
        <HStack gap="1.5" fontWeight="semibold">
          <ChakraLogo /> Chakra UI
        </HStack>

        <NavigationMenu.Root openDelay={0} closeDelay={600}>
          <NavigationMenu.List>
            <NavigationMenu.Item value="shop">
              <NavigationMenu.Trigger>
                Shop <LuChevronDown />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  <NavigationMenu.Link href="#">
                    <Text>New arrivals</Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text>Best sellers</Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text>Gift cards</Text>
                  </NavigationMenu.Link>
                </Stack>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            <NavigationMenu.Item value="help">
              <NavigationMenu.Trigger>
                Help <LuChevronDown />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  <NavigationMenu.Link href="#">
                    <Text>Shipping</Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text>Returns</Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text>Contact us</Text>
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
    </Box>
  )
}
