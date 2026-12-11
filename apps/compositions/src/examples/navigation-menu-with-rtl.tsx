import {
  Box,
  LocaleProvider,
  NavigationMenu,
  Stack,
  Text,
} from "@chakra-ui/react"
import { LuChevronDown } from "react-icons/lu"

export const NavigationMenuWithRtl = () => {
  return (
    <LocaleProvider locale="ar-AE">
      <Box minH="sm" dir="rtl">
        <NavigationMenu.Root>
          <NavigationMenu.List>
            {menus.map((menu) => (
              <NavigationMenu.Item key={menu.value} value={menu.value}>
                <NavigationMenu.Trigger>
                  {menu.label} <LuChevronDown />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content>
                  <Stack gap="0" width="2xs">
                    {menu.links.map((link) => (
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
          <NavigationMenu.ViewportPositioner align="end">
            <NavigationMenu.Viewport />
          </NavigationMenu.ViewportPositioner>
        </NavigationMenu.Root>
      </Box>
    </LocaleProvider>
  )
}

const menus = [
  { value: "products", label: "المنتجات", links: ["التحليلات", "التقارير"] },
  { value: "company", label: "الشركة", links: ["من نحن", "الوظائف", "تواصل"] },
]
