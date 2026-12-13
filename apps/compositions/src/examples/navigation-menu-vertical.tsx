import { Box, NavigationMenu, SimpleGrid, Stack, Text } from "@chakra-ui/react"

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
            <NavigationMenu.Trigger>
              Projects <NavigationMenu.TriggerIndicator />
            </NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <SimpleGrid columns={2} gap="4" width="md">
                <Stack gap="0">
                  <Text px="3" color="fg.muted">
                    Active
                  </Text>
                  {active.map((link) => (
                    <NavigationMenu.Link key={link} href="#">
                      {link}
                    </NavigationMenu.Link>
                  ))}
                </Stack>
                <Stack gap="0">
                  <Text px="3" color="fg.muted">
                    Archived
                  </Text>
                  {archived.map((link) => (
                    <NavigationMenu.Link key={link} href="#">
                      {link}
                    </NavigationMenu.Link>
                  ))}
                </Stack>
              </SimpleGrid>
            </NavigationMenu.Content>
          </NavigationMenu.Item>

          <NavigationMenu.Item value="team">
            <NavigationMenu.Trigger>
              Team <NavigationMenu.TriggerIndicator />
            </NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <Stack gap="0" width="2xs">
                {team.map((link) => (
                  <NavigationMenu.Link key={link} href="#">
                    {link}
                  </NavigationMenu.Link>
                ))}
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

const active = ["Website redesign", "Mobile app"]

const archived = ["Q3 campaign", "Brand refresh"]

const team = ["Members", "Roles"]
