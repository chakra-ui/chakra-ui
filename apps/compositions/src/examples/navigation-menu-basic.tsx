import {
  Box,
  Button,
  HStack,
  NavigationMenu,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react"
import { ChakraLogo } from "compositions/lib/chakra-logo"

export const NavigationMenuBasic = () => {
  return (
    <Box minH="64">
      <HStack as="header" gap="6">
        <HStack gap="1.5" fontWeight="semibold">
          <ChakraLogo /> Chakra UI
        </HStack>

        <NavigationMenu.Root>
          <NavigationMenu.List>
            <NavigationMenu.Item value="products">
              <NavigationMenu.Trigger>
                Products <NavigationMenu.TriggerIndicator />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <SimpleGrid columns={2} width="lg">
                  {products.map((item) => (
                    <NavigationMenu.Link key={item.title} href="#">
                      <Stack gap="0.5">
                        <Text fontWeight="medium">{item.title}</Text>
                        <Text color="fg.muted">{item.description}</Text>
                      </Stack>
                    </NavigationMenu.Link>
                  ))}
                </SimpleGrid>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            <NavigationMenu.Item value="resources">
              <NavigationMenu.Trigger>
                Resources <NavigationMenu.TriggerIndicator />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  {resources.map((item) => (
                    <NavigationMenu.Link key={item.title} href="#">
                      <Stack gap="0.5">
                        <Text fontWeight="medium">{item.title}</Text>
                        <Text color="fg.muted">{item.description}</Text>
                      </Stack>
                    </NavigationMenu.Link>
                  ))}
                </Stack>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            <NavigationMenu.Item value="pricing">
              <NavigationMenu.Link href="#">Pricing</NavigationMenu.Link>
            </NavigationMenu.Item>
          </NavigationMenu.List>

          <NavigationMenu.ViewportPositioner align="start">
            <NavigationMenu.Viewport />
          </NavigationMenu.ViewportPositioner>
        </NavigationMenu.Root>

        <HStack gap="2" ms="auto">
          <Button size="sm" variant="ghost">
            Sign in
          </Button>
          <Button size="sm">Get started</Button>
        </HStack>
      </HStack>
    </Box>
  )
}

const products = [
  { title: "Analytics", description: "Track what matters to your team" },
  { title: "Automations", description: "Run work on a schedule" },
  { title: "Reports", description: "Share results with anyone" },
  { title: "Integrations", description: "Connect the tools you use" },
]

const resources = [
  { title: "Docs", description: "Guides and API reference" },
  { title: "Blog", description: "Product news and stories" },
  { title: "Changelog", description: "See what shipped" },
]
