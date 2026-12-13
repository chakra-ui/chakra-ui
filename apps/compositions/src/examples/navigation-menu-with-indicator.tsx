import { Box, HStack, NavigationMenu, Stack, Text } from "@chakra-ui/react"
import { ChakraLogo } from "compositions/lib/chakra-logo"
import { LuGithub } from "react-icons/lu"

export const NavigationMenuWithIndicator = () => {
  return (
    <Box minH="52">
      <HStack as="header" gap="6">
        <HStack gap="1.5" fontWeight="semibold">
          <ChakraLogo /> Chakra UI
        </HStack>

        <NavigationMenu.Root>
          <NavigationMenu.List>
            <NavigationMenu.Item value="learn">
              <NavigationMenu.Trigger>Learn</NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  <NavigationMenu.Link href="#">
                    <Text>Tutorials</Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text>Courses</Text>
                  </NavigationMenu.Link>
                </Stack>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            <NavigationMenu.Item value="build">
              <NavigationMenu.Trigger>Build</NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  <NavigationMenu.Link href="#">
                    <Text>Templates</Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text>Examples</Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text>CLI</Text>
                  </NavigationMenu.Link>
                </Stack>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            <NavigationMenu.Item value="connect">
              <NavigationMenu.Trigger>Connect</NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  <NavigationMenu.Link href="#">
                    <Text>Discord</Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text>GitHub</Text>
                  </NavigationMenu.Link>
                </Stack>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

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
