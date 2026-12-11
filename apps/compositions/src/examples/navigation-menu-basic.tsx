import { Box, NavigationMenu, SimpleGrid, Text } from "@chakra-ui/react"
import { LuChevronDown } from "react-icons/lu"

export const NavigationMenuBasic = () => {
  return (
    <Box minH="sm">
      <NavigationMenu.Root>
        <NavigationMenu.List>
          <NavigationMenu.Item value="products">
            <NavigationMenu.Trigger>
              Products <LuChevronDown />
            </NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <SimpleGrid columns={2} width="lg">
                {products.map((item) => (
                  <NavigationMenu.Link key={item.title} href="#">
                    <Text fontWeight="medium">{item.title}</Text>
                    <Text color="fg.muted">{item.description}</Text>
                  </NavigationMenu.Link>
                ))}
              </SimpleGrid>
            </NavigationMenu.Content>
          </NavigationMenu.Item>

          <NavigationMenu.Item value="resources">
            <NavigationMenu.Trigger>
              Resources <LuChevronDown />
            </NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <SimpleGrid columns={1} width="2xs">
                {resources.map((item) => (
                  <NavigationMenu.Link key={item.title} href="#">
                    <Text fontWeight="medium">{item.title}</Text>
                    <Text color="fg.muted">{item.description}</Text>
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
    </Box>
  )
}

const products = [
  { title: "Analytics", description: "Track what matters to your team" },
  { title: "Automations", description: "Run work on a schedule" },
  { title: "Reports", description: "Share results with anyone" },
  { title: "Integrations", description: "Connect the tools you use" },
]

const resources = [
  { title: "Docs", description: "Guides and API reference" },
  { title: "Blog", description: "Product news and stories" },
  { title: "Changelog", description: "See what shipped" },
]
