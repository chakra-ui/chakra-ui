import { Box, NavigationMenu, Stack, Text } from "@chakra-ui/react"
import { LuChevronDown } from "react-icons/lu"

export const NavigationMenuWithoutViewport = () => {
  return (
    <Box minH="sm">
      <NavigationMenu.Root>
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
      </NavigationMenu.Root>
    </Box>
  )
}

const menus = [
  { value: "shop", label: "Shop", links: ["New arrivals", "Best sellers"] },
  { value: "help", label: "Help", links: ["Shipping", "Returns", "Contact"] },
]
