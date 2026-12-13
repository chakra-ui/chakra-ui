import {
  Badge,
  Box,
  Flex,
  HStack,
  Image,
  NavigationMenu,
  SimpleGrid,
  Square,
  Stack,
  Text,
} from "@chakra-ui/react"
import { ChakraLogo } from "compositions/lib/chakra-logo"
import { LuChartLine, LuPlug, LuShieldCheck, LuWorkflow } from "react-icons/lu"

export const NavigationMenuWithMedia = () => {
  return (
    <Box minH="sm">
      <HStack as="header" gap="6">
        <HStack gap="1.5" fontWeight="semibold">
          <ChakraLogo /> Chakra UI
        </HStack>

        <NavigationMenu.Root>
          <NavigationMenu.List>
            <NavigationMenu.Item value="platform">
              <NavigationMenu.Trigger>
                Platform <NavigationMenu.TriggerIndicator />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Flex gap="3" width="lg">
                  <NavigationMenu.Link href="#" flex="1" p="2">
                    <Stack gap="0.5">
                      <Image
                        src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&h=400&q=80"
                        alt=""
                        aspectRatio="16/10"
                        borderRadius="l2"
                        width="full"
                      />
                      <HStack mt="2">
                        <Text fontWeight="medium">Workflows 2.0</Text>
                        <Badge colorPalette="teal" size="sm">
                          New
                        </Badge>
                      </HStack>
                      <Text color="fg.muted">
                        Build multi-step automations with a visual editor.
                      </Text>
                    </Stack>
                  </NavigationMenu.Link>

                  <Stack gap="0" flex="1">
                    <NavigationMenu.Link href="#">
                      <HStack gap="3" align="flex-start">
                        <Square size="8" bg="bg.muted" borderRadius="l2">
                          <LuChartLine />
                        </Square>
                        <Box>
                          <Text fontWeight="medium">Insights</Text>
                          <Text color="fg.muted">
                            Dashboards for every team
                          </Text>
                        </Box>
                      </HStack>
                    </NavigationMenu.Link>
                    <NavigationMenu.Link href="#">
                      <HStack gap="3" align="flex-start">
                        <Square size="8" bg="bg.muted" borderRadius="l2">
                          <LuWorkflow />
                        </Square>
                        <Box>
                          <Text fontWeight="medium">Automations</Text>
                          <Text color="fg.muted">Run work on a schedule</Text>
                        </Box>
                      </HStack>
                    </NavigationMenu.Link>
                    <NavigationMenu.Link href="#">
                      <HStack gap="3" align="flex-start">
                        <Square size="8" bg="bg.muted" borderRadius="l2">
                          <LuPlug />
                        </Square>
                        <Box>
                          <Text fontWeight="medium">Integrations</Text>
                          <Text color="fg.muted">Connect 200+ tools</Text>
                        </Box>
                      </HStack>
                    </NavigationMenu.Link>
                    <NavigationMenu.Link href="#">
                      <HStack gap="3" align="flex-start">
                        <Square size="8" bg="bg.muted" borderRadius="l2">
                          <LuShieldCheck />
                        </Square>
                        <Box>
                          <Text fontWeight="medium">Security</Text>
                          <Text color="fg.muted">
                            SSO, audit logs and roles
                          </Text>
                        </Box>
                      </HStack>
                    </NavigationMenu.Link>
                  </Stack>
                </Flex>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            <NavigationMenu.Item value="stories">
              <NavigationMenu.Trigger>
                Stories <NavigationMenu.TriggerIndicator />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <SimpleGrid columns={2} gap="1" width="lg">
                  <NavigationMenu.Link href="#">
                    <Stack gap="0.5">
                      <Image
                        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=480&h=270&q=80"
                        alt=""
                        aspectRatio="16/9"
                        borderRadius="l2"
                        width="full"
                      />
                      <Text fontWeight="medium" mt="1">
                        How Acme cut reporting time in half
                      </Text>
                      <Text color="fg.muted">Nov 28</Text>
                    </Stack>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#">
                    <Stack gap="0.5">
                      <Image
                        src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=480&h=270&q=80"
                        alt=""
                        aspectRatio="16/9"
                        borderRadius="l2"
                        width="full"
                      />
                      <Text fontWeight="medium" mt="1">
                        Scaling support to 40 countries
                      </Text>
                      <Text color="fg.muted">Nov 12</Text>
                    </Stack>
                  </NavigationMenu.Link>
                </SimpleGrid>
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
      </HStack>
    </Box>
  )
}
