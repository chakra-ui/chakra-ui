import { NavigationMenu, Stack, Text } from "@chakra-ui/react"
import { LuChevronRight } from "react-icons/lu"

export const NavigationMenuVertical = () => {
  return (
    <NavigationMenu.Root orientation="vertical">
      <NavigationMenu.List width="48">
        <NavigationMenu.Item value="account">
          <NavigationMenu.Trigger justifyContent="space-between">
            Account <LuChevronRight />
          </NavigationMenu.Trigger>
          <NavigationMenu.Content top="0" insetStart="calc(100% + 0.5rem)">
            <Stack gap="0" width="2xs">
              {["Profile", "Billing", "Security"].map((link) => (
                <NavigationMenu.Link key={link} href="#">
                  <Text>{link}</Text>
                </NavigationMenu.Link>
              ))}
            </Stack>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="team">
          <NavigationMenu.Link href="#">Team</NavigationMenu.Link>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="settings">
          <NavigationMenu.Link href="#">Settings</NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  )
}
