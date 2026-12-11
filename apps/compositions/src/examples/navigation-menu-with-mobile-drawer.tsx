import {
  Box,
  CloseButton,
  Drawer,
  IconButton,
  Link,
  NavigationMenu,
  Portal,
  Stack,
  Text,
} from "@chakra-ui/react"
import { LuChevronDown, LuMenu } from "react-icons/lu"

export const NavigationMenuWithMobileDrawer = () => {
  return (
    <Box minH={{ md: "sm" }}>
      <NavigationMenu.Root hideBelow="md">
        <NavigationMenu.List>
          {sections.map((section) => (
            <NavigationMenu.Item key={section.label} value={section.label}>
              <NavigationMenu.Trigger>
                {section.label} <LuChevronDown />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  {section.links.map((link) => (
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

      <Drawer.Root placement="start">
        <Drawer.Trigger asChild>
          <IconButton aria-label="Open menu" variant="ghost" hideFrom="md">
            <LuMenu />
          </IconButton>
        </Drawer.Trigger>
        <Portal>
          <Drawer.Backdrop />
          <Drawer.Positioner>
            <Drawer.Content>
              <Drawer.Header>
                <Drawer.Title>Menu</Drawer.Title>
              </Drawer.Header>
              <Drawer.Body>
                <Stack as="nav" gap="6">
                  {sections.map((section) => (
                    <Stack key={section.label} gap="2">
                      <Text fontWeight="semibold">{section.label}</Text>
                      {section.links.map((link) => (
                        <Link key={link} href="#" color="fg.muted">
                          {link}
                        </Link>
                      ))}
                    </Stack>
                  ))}
                </Stack>
              </Drawer.Body>
              <Drawer.CloseTrigger asChild>
                <CloseButton size="sm" />
              </Drawer.CloseTrigger>
            </Drawer.Content>
          </Drawer.Positioner>
        </Portal>
      </Drawer.Root>
    </Box>
  )
}

const sections = [
  { label: "Product", links: ["Features", "Integrations", "Pricing"] },
  { label: "Company", links: ["About", "Careers", "Contact"] },
]
