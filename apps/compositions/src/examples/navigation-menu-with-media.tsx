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
                    {features.map((item) => (
                      <NavigationMenu.Link key={item.title} href="#">
                        <HStack gap="3" align="flex-start">
                          <Square size="8" bg="bg.muted" borderRadius="l2">
                            <item.icon />
                          </Square>
                          <Box>
                            <Text fontWeight="medium">{item.title}</Text>
                            <Text color="fg.muted">{item.description}</Text>
                          </Box>
                        </HStack>
                      </NavigationMenu.Link>
                    ))}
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
                  {stories.map((story) => (
                    <NavigationMenu.Link key={story.title} href="#">
                      <Stack gap="1">
                        <Image
                          src={story.image}
                          alt=""
                          aspectRatio="16/9"
                          borderRadius="l2"
                          width="full"
                        />
                        <Text fontWeight="medium">{story.title}</Text>
                        <Text color="fg.muted">{story.date}</Text>
                      </Stack>
                    </NavigationMenu.Link>
                  ))}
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

const features = [
  {
    icon: LuChartLine,
    title: "Insights",
    description: "Dashboards for every team",
  },
  {
    icon: LuWorkflow,
    title: "Automations",
    description: "Run work on a schedule",
  },
  { icon: LuPlug, title: "Integrations", description: "Connect 200+ tools" },
  {
    icon: LuShieldCheck,
    title: "Security",
    description: "SSO, audit logs and roles",
  },
]

const stories = [
  {
    title: "How Acme cut reporting time in half",
    date: "Nov 28",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=480&h=270&q=80",
  },
  {
    title: "Scaling support to 40 countries",
    date: "Nov 12",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=480&h=270&q=80",
  },
]
