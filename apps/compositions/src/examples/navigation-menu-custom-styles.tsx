import { Box, HStack, NavigationMenu, Stack, Text } from "@chakra-ui/react"
import { ChakraLogo } from "compositions/lib/chakra-logo"

export const NavigationMenuCustomStyles = () => {
  return (
    <Box minH="52">
      <HStack as="header" gap="6">
        <HStack gap="1.5" fontWeight="semibold">
          <ChakraLogo /> Chakra UI
        </HStack>

        <NavigationMenu.Root>
          <NavigationMenu.List>
            <NavigationMenu.Item value="product">
              <NavigationMenu.Trigger
                rounded="full"
                _open={{ bg: "teal.solid", color: "teal.contrast" }}
              >
                Product <NavigationMenu.TriggerIndicator />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  {product.map((item) => (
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
              <NavigationMenu.Link
                href="#"
                current
                rounded="full"
                _current={{ bg: "teal.solid", color: "teal.contrast" }}
              >
                Pricing
              </NavigationMenu.Link>
            </NavigationMenu.Item>

            <NavigationMenu.Item value="blog">
              <NavigationMenu.Link href="#" rounded="full">
                Blog
              </NavigationMenu.Link>
            </NavigationMenu.Item>
          </NavigationMenu.List>
        </NavigationMenu.Root>
      </HStack>
    </Box>
  )
}

const product = [
  { title: "Features", description: "Everything in the box" },
  { title: "Integrations", description: "Connect the tools you use" },
]
