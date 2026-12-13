import { Box, NavigationMenu, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import { LuChevronRight } from "react-icons/lu"

export const NavigationMenuVertical = () => {
  return (
    <Box minH="52">
      <NavigationMenu.Root orientation="vertical">
        <NavigationMenu.List width="48">
          <NavigationMenu.Item value="dashboard">
            <NavigationMenu.Link href="#" current>
              Dashboard
            </NavigationMenu.Link>
          </NavigationMenu.Item>

          <NavigationMenu.Item value="projects">
            <NavigationMenu.Trigger justifyContent="space-between">
              Projects <LuChevronRight />
            </NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <SimpleGrid columns={2} gap="4" width="md">
                <Stack gap="0">
                  <Text px="3" color="fg.muted">
                    Active
                  </Text>
                  <NavigationMenu.Link href="#">
                    Website redesign
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">Mobile app</NavigationMenu.Link>
                </Stack>
                <Stack gap="0">
                  <Text px="3" color="fg.muted">
                    Archived
                  </Text>
                  <NavigationMenu.Link href="#">
                    Q3 campaign
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    Brand refresh
                  </NavigationMenu.Link>
                </Stack>
              </SimpleGrid>
            </NavigationMenu.Content>
          </NavigationMenu.Item>

          <NavigationMenu.Item value="team">
            <NavigationMenu.Trigger justifyContent="space-between">
              Team <LuChevronRight />
            </NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <Stack gap="0" width="2xs">
                <NavigationMenu.Link href="#">Members</NavigationMenu.Link>
                <NavigationMenu.Link href="#">Roles</NavigationMenu.Link>
              </Stack>
            </NavigationMenu.Content>
          </NavigationMenu.Item>

          <NavigationMenu.Item value="settings">
            <NavigationMenu.Link href="#">Settings</NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>

        <NavigationMenu.ViewportPositioner>
          <NavigationMenu.Viewport />
        </NavigationMenu.ViewportPositioner>
      </NavigationMenu.Root>
    </Box>
  )
}
