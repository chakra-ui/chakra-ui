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
import {
  LuArrowRight,
  LuBuilding2,
  LuChevronDown,
  LuFactory,
  LuUsers,
} from "react-icons/lu"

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
                Solutions <LuChevronDown />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <SimpleGrid columns={3} gap="2" width="lg">
                  <Stack gap="1">
                    <HStack
                      px="3"
                      gap="1.5"
                      textStyle="xs"
                      fontWeight="medium"
                      color="fg.subtle"
                    >
                      <LuUsers />
                      By team
                    </HStack>
                    <NavigationMenu.Link href="#">
                      <Text>Engineering</Text>
                    </NavigationMenu.Link>
                    <NavigationMenu.Link href="#">
                      <Text>Design</Text>
                    </NavigationMenu.Link>
                    <NavigationMenu.Link href="#">
                      <Text>Marketing</Text>
                    </NavigationMenu.Link>
                    <NavigationMenu.Link href="#">
                      <Text>Support</Text>
                    </NavigationMenu.Link>
                  </Stack>
                  <Stack gap="1">
                    <HStack
                      px="3"
                      gap="1.5"
                      textStyle="xs"
                      fontWeight="medium"
                      color="fg.subtle"
                    >
                      <LuBuilding2 />
                      By size
                    </HStack>
                    <NavigationMenu.Link href="#">
                      <Text>Startups</Text>
                    </NavigationMenu.Link>
                    <NavigationMenu.Link href="#">
                      <Text>Mid-market</Text>
                    </NavigationMenu.Link>
                    <NavigationMenu.Link href="#">
                      <Text>Enterprise</Text>
                    </NavigationMenu.Link>
                  </Stack>
                  <Stack gap="1">
                    <HStack
                      px="3"
                      gap="1.5"
                      textStyle="xs"
                      fontWeight="medium"
                      color="fg.subtle"
                    >
                      <LuFactory />
                      By industry
                    </HStack>
                    <NavigationMenu.Link href="#">
                      <Text>Fintech</Text>
                    </NavigationMenu.Link>
                    <NavigationMenu.Link href="#">
                      <Text>Healthcare</Text>
                    </NavigationMenu.Link>
                    <NavigationMenu.Link href="#">
                      <Text>Education</Text>
                    </NavigationMenu.Link>
                    <NavigationMenu.Link href="#">
                      <Text>Retail</Text>
                    </NavigationMenu.Link>
                  </Stack>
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
