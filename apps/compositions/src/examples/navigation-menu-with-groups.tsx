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
import { LuArrowRight, LuChevronDown } from "react-icons/lu"

export const NavigationMenuWithGroups = () => {
  return (
    <Box minH="md">
      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item value="solutions">
            <NavigationMenu.Trigger>
              Solutions <LuChevronDown />
            </NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <SimpleGrid columns={3} gap="4" width="2xl">
                {groups.map((group) => (
                  <Stack key={group.title} gap="1">
                    <Text
                      px="3"
                      textStyle="xs"
                      fontWeight="medium"
                      color="fg.subtle"
                    >
                      {group.title}
                    </Text>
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
    </Box>
  )
}

const groups = [
  {
    title: "By team",
    links: ["Engineering", "Design", "Marketing", "Support"],
  },
  {
    title: "By size",
    links: ["Startups", "Mid-market", "Enterprise"],
  },
  {
    title: "By industry",
    links: ["Fintech", "Healthcare", "Education", "Retail"],
  },
]
