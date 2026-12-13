import {
  Box,
  HStack,
  LocaleProvider,
  NavigationMenu,
  Stack,
  Text,
} from "@chakra-ui/react"
import { ChakraLogo } from "compositions/lib/chakra-logo"
import { LuChevronDown } from "react-icons/lu"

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
              <NavigationMenu.Item value="products">
                <NavigationMenu.Trigger>
                  المنتجات <LuChevronDown />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content>
                  <Stack gap="0" width="3xs">
                    <NavigationMenu.Link href="#">
                      <Text>التحليلات</Text>
                    </NavigationMenu.Link>
                    <NavigationMenu.Link href="#">
                      <Text>التقارير</Text>
                    </NavigationMenu.Link>
                  </Stack>
                </NavigationMenu.Content>
              </NavigationMenu.Item>

              <NavigationMenu.Item value="company">
                <NavigationMenu.Trigger>
                  الشركة <LuChevronDown />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content>
                  <Stack gap="0" width="3xs">
                    <NavigationMenu.Link href="#">
                      <Text>من نحن</Text>
                    </NavigationMenu.Link>
                    <NavigationMenu.Link href="#">
                      <Text>الوظائف</Text>
                    </NavigationMenu.Link>
                    <NavigationMenu.Link href="#">
                      <Text>تواصل</Text>
                    </NavigationMenu.Link>
                  </Stack>
                </NavigationMenu.Content>
              </NavigationMenu.Item>

              <NavigationMenu.Indicator />
            </NavigationMenu.List>

            <NavigationMenu.ViewportPositioner align="end">
              <NavigationMenu.Viewport />
            </NavigationMenu.ViewportPositioner>
          </NavigationMenu.Root>
        </HStack>
      </Box>
    </LocaleProvider>
  )
}
