import { Box, HStack, NavigationMenu, Stack, Text } from "@chakra-ui/react"
import { ChakraLogo } from "compositions/lib/chakra-logo"
import { LuChevronDown } from "react-icons/lu"

export const NavigationMenuClickToOpen = () => {
  return (
    <Box minH="52">
      <HStack as="header" gap="6">
        <HStack gap="1.5" fontWeight="semibold">
          <ChakraLogo /> Chakra UI
        </HStack>

        <NavigationMenu.Root disableHoverTrigger>
          <NavigationMenu.List>
            <NavigationMenu.Item value="projects">
              <NavigationMenu.Trigger>
                Projects <LuChevronDown />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  <NavigationMenu.Link href="#">
                    <Text>All projects</Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text>Archived</Text>
                  </NavigationMenu.Link>
                </Stack>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            <NavigationMenu.Item value="team">
              <NavigationMenu.Trigger>
                Team <LuChevronDown />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  <NavigationMenu.Link href="#">
                    <Text>Members</Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text>Roles</Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text>Invites</Text>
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
