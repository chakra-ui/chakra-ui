import {
  Box,
  Flex,
  HStack,
  NavigationMenu,
  Separator,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react"
import { ChakraLogo } from "compositions/lib/chakra-logo"
import { LuArrowRight, LuBuilding2, LuFactory, LuUsers } from "react-icons/lu"

export const NavigationMenuWithGroups = () => {
  return (
    <Box minH="80">
      <HStack as="header" gap="6">
        <HStack gap="1.5" fontWeight="semibold">
          <ChakraLogo /> Chakra UI
        </HStack>

        <NavigationMenu.Root>
          <NavigationMenu.List>
            <NavigationMenu.Item value="solutions">
              <NavigationMenu.Trigger>
                Solutions <NavigationMenu.TriggerIndicator />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <SimpleGrid columns={3} gap="2" width="lg">
                  {groups.map((group) => (
                    <Stack key={group.title} gap="1">
                      <HStack
                        px="3"
                        gap="1.5"
                        textStyle="xs"
                        fontWeight="medium"
                        color="fg.subtle"
                      >
                        <group.icon />
                        {group.title}
                      </HStack>
                      {group.links.map((link) => (
                        <NavigationMenu.Link key={link} href="#">
                          <Text>{link}</Text>
                        </NavigationMenu.Link>
                      ))}
                    </Stack>
                  ))}
                </SimpleGrid>
                <Separator my="2" />
                <Flex justify="space-between" align="center" px="3" py="1">
                  <Text color="fg.muted">Not sure where to start?</Text>
                  <NavigationMenu.Link href="#">
                    <HStack gap="1">
                      Talk to sales <LuArrowRight />
                    </HStack>
                  </NavigationMenu.Link>
                </Flex>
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

const groups = [
  {
    title: "By team",
    icon: LuUsers,
    links: ["Engineering", "Design", "Marketing", "Support"],
  },
  {
    title: "By size",
    icon: LuBuilding2,
    links: ["Startups", "Mid-market", "Enterprise"],
  },
  {
    title: "By industry",
    icon: LuFactory,
    links: ["Fintech", "Healthcare", "Education", "Retail"],
  },
]
