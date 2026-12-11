import { NavigationMenu, Stack, Text } from "@chakra-ui/react"
import { LuChevronDown } from "react-icons/lu"

export const NavigationMenuClickToOpen = () => {
  return (
    <NavigationMenu.Root minH="sm" disableHoverTrigger>
      <NavigationMenu.List>
        {menus.map((menu) => (
          <NavigationMenu.Item key={menu.value} value={menu.value}>
            <NavigationMenu.Trigger>
              {menu.label} <LuChevronDown />
            </NavigationMenu.Trigger>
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
      </NavigationMenu.List>
      <NavigationMenu.ViewportPositioner align="start">
        <NavigationMenu.Viewport />
      </NavigationMenu.ViewportPositioner>
    </NavigationMenu.Root>
  )
}

const menus = [
  { value: "projects", label: "Projects", links: ["All projects", "Archived"] },
  { value: "team", label: "Team", links: ["Members", "Roles", "Invites"] },
]
