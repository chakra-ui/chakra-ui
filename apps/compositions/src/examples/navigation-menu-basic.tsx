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
import { LuChevronDown } from "react-icons/lu"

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
                Products <LuChevronDown />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <SimpleGrid columns={2} width="lg">
                  <NavigationMenu.Link href="#">
                    <Text fontWeight="medium">Analytics</Text>
                    <Text color="fg.muted">
                      Track what matters to your team
                    </Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text fontWeight="medium">Automations</Text>
                    <Text color="fg.muted">Run work on a schedule</Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text fontWeight="medium">Reports</Text>
                    <Text color="fg.muted">Share results with anyone</Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text fontWeight="medium">Integrations</Text>
                    <Text color="fg.muted">Connect the tools you use</Text>
                  </NavigationMenu.Link>
                </SimpleGrid>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            <NavigationMenu.Item value="resources">
              <NavigationMenu.Trigger>
                Resources <LuChevronDown />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  <NavigationMenu.Link href="#">
                    <Text fontWeight="medium">Docs</Text>
                    <Text color="fg.muted">Guides and API reference</Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text fontWeight="medium">Blog</Text>
                    <Text color="fg.muted">Product news and stories</Text>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Text fontWeight="medium">Changelog</Text>
                    <Text color="fg.muted">See what shipped</Text>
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
