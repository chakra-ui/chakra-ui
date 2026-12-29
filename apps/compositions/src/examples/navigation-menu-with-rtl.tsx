import {
  Box,
  HStack,
  LocaleProvider,
  NavigationMenu,
  Stack,
  Text,
} from "@chakra-ui/react"
import { ChakraLogo } from "compositions/lib/chakra-logo"

export const NavigationMenuWithRtl = () => {
  return (
    <LocaleProvider locale="ar-AE">
      <Box minH="52" dir="rtl">
        <HStack as="header" gap="6">
          <HStack gap="1.5" fontWeight="semibold">
            <ChakraLogo /> Chakra UI
          </HStack>

          <NavigationMenu.Root>
            <NavigationMenu.List>
              {items.map((item) => (
                <NavigationMenu.Item key={item.value} value={item.value}>
                  <NavigationMenu.Trigger>
                    {item.label} <NavigationMenu.TriggerIndicator />
                  </NavigationMenu.Trigger>
                  <NavigationMenu.Content>
                    <Stack gap="0" width="3xs">
                      {item.links.map((link) => (
                        <NavigationMenu.Link key={link} href="#">
                          <Text>{link}</Text>
                        </NavigationMenu.Link>
                      ))}
                    </Stack>
                  </NavigationMenu.Content>
                </NavigationMenu.Item>
              ))}
              <NavigationMenu.Indicator />
            </NavigationMenu.List>

            <NavigationMenu.ViewportPositioner align="start">
              <NavigationMenu.Viewport />
            </NavigationMenu.ViewportPositioner>
          </NavigationMenu.Root>
        </HStack>
      </Box>
    </LocaleProvider>
  )
}

const items = [
  { value: "products", label: "المنتجات", links: ["التحليلات", "التقارير"] },
  { value: "company", label: "الشركة", links: ["من نحن", "الوظائف", "تواصل"] },
]
