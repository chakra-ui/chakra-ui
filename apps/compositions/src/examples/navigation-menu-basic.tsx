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
                  <NavigationMenu.Link href="#">
                    <Stack gap="0.5">
                      <Text fontWeight="medium">Analytics</Text>
                      <Text color="fg.muted">
                        Track what matters to your team
                      </Text>
                    </Stack>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Stack gap="0.5">
                      <Text fontWeight="medium">Automations</Text>
                      <Text color="fg.muted">Run work on a schedule</Text>
                    </Stack>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Stack gap="0.5">
                      <Text fontWeight="medium">Reports</Text>
                      <Text color="fg.muted">Share results with anyone</Text>
                    </Stack>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Stack gap="0.5">
                      <Text fontWeight="medium">Integrations</Text>
                      <Text color="fg.muted">Connect the tools you use</Text>
                    </Stack>
                  </NavigationMenu.Link>
                </SimpleGrid>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            <NavigationMenu.Item value="resources">
              <NavigationMenu.Trigger>
                Resources <NavigationMenu.TriggerIndicator />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  <NavigationMenu.Link href="#">
                    <Stack gap="0.5">
                      <Text fontWeight="medium">Docs</Text>
                      <Text color="fg.muted">Guides and API reference</Text>
                    </Stack>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Stack gap="0.5">
                      <Text fontWeight="medium">Blog</Text>
                      <Text color="fg.muted">Product news and stories</Text>
                    </Stack>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Stack gap="0.5">
                      <Text fontWeight="medium">Changelog</Text>
                      <Text color="fg.muted">See what shipped</Text>
                    </Stack>
                  </NavigationMenu.Link>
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
