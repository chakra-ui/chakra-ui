import { Box, HStack, NavigationMenu, Stack, Text } from "@chakra-ui/react"
import { ChakraLogo } from "compositions/lib/chakra-logo"

export const NavigationMenuWithDefaultValue = () => {
  return (
    <Box minH="52">
      <HStack as="header" gap="6">
        <HStack gap="1.5" fontWeight="semibold">
          <ChakraLogo /> Chakra UI
        </HStack>

        <NavigationMenu.Root defaultValue="features">
          <NavigationMenu.List>
            {items.map((item) => (
              <NavigationMenu.Item key={item.value} value={item.value}>
                <NavigationMenu.Trigger>
                  {item.label} <NavigationMenu.TriggerIndicator />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content>
                  <Stack gap="0" width="2xs">
                    {item.links.map((link) => (
                      <NavigationMenu.Link key={link.title} href="#">
                        <Stack gap="0.5">
                          <Text fontWeight="medium">{link.title}</Text>
                          <Text color="fg.muted">{link.description}</Text>
                        </Stack>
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
      </HStack>
    </Box>
  )
}

const items = [
  {
    value: "features",
    label: "Features",
    links: [
      { title: "Dashboards", description: "See every metric in one place" },
      { title: "Alerts", description: "Know when numbers move" },
    ],
  },
  {
    value: "company",
    label: "Company",
    links: [
      { title: "About", description: "Who we are" },
      { title: "Careers", description: "We're hiring" },
    ],
  },
]
