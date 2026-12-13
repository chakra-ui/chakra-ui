import { Flex, HStack, NavigationMenu } from "@chakra-ui/react"
import { ChakraLogo } from "compositions/lib/chakra-logo"

export const NavigationMenuWithCurrentLink = () => {
  return (
    <HStack as="header" gap="6">
      <HStack gap="1.5" fontWeight="semibold">
        <ChakraLogo /> Chakra UI
      </HStack>

      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item value="home">
            <NavigationMenu.Link href="#">Home</NavigationMenu.Link>
          </NavigationMenu.Item>
          <NavigationMenu.Item value="pricing">
            <NavigationMenu.Link href="#" current>
              Pricing
            </NavigationMenu.Link>
          </NavigationMenu.Item>
          <NavigationMenu.Item value="blog">
            <NavigationMenu.Link href="#">Blog</NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>
    </HStack>
  )
}
