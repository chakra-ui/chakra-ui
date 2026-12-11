import { Box, NavigationMenu, Stack, Text } from "@chakra-ui/react"

export const NavigationMenuWithIndicator = () => {
  return (
    <Box minH="sm">
      <NavigationMenu.Root>
        <NavigationMenu.List>
          {menus.map((menu) => (
            <NavigationMenu.Item key={menu.value} value={menu.value}>
              <NavigationMenu.Trigger>{menu.label}</NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  {menu.links.map((link) => (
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
    </Box>
  )
}

const menus = [
  { value: "learn", label: "Learn", links: ["Tutorials", "Courses"] },
  { value: "build", label: "Build", links: ["Templates", "Examples", "CLI"] },
  { value: "connect", label: "Connect", links: ["Discord", "GitHub"] },
]
