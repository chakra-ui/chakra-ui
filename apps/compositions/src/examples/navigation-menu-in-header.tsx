import {
  Avatar,
  Box,
  Button,
  Flex,
  HStack,
  NavigationMenu,
  Stack,
  Text,
} from "@chakra-ui/react"
import { LuChevronDown } from "react-icons/lu"

export const NavigationMenuInHeader = () => {
  return (
    <Box minH="sm">
      <Flex
        as="header"
        align="center"
        justify="space-between"
        gap="6"
        px="4"
        py="2"
        borderBottomWidth="1px"
      >
        <HStack gap="1.5" fontWeight="semibold">
          <ChakraLogo />
          Chakra UI
        </HStack>

        <NavigationMenu.Root>
          <NavigationMenu.List>
            <NavigationMenu.Item value="product">
              <NavigationMenu.Trigger>
                Product <LuChevronDown />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <Stack gap="0" width="2xs">
                  {product.map((item) => (
                    <NavigationMenu.Link key={item.title} href="#">
                      <Text fontWeight="medium">{item.title}</Text>
                      <Text color="fg.muted">{item.description}</Text>
                    </NavigationMenu.Link>
                  ))}
                </Stack>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
            <NavigationMenu.Item value="customers">
              <NavigationMenu.Link href="#">Customers</NavigationMenu.Link>
            </NavigationMenu.Item>
            <NavigationMenu.Item value="pricing">
              <NavigationMenu.Link href="#">Pricing</NavigationMenu.Link>
            </NavigationMenu.Item>
          </NavigationMenu.List>
          <NavigationMenu.ViewportPositioner align="start">
            <NavigationMenu.Viewport />
          </NavigationMenu.ViewportPositioner>
        </NavigationMenu.Root>

        <HStack gap="3">
          <Button size="sm" variant="ghost">
            Docs
          </Button>
          <Avatar.Root size="xs">
            <Avatar.Fallback name="Dana Kim" />
          </Avatar.Root>
        </HStack>
      </Flex>
    </Box>
  )
}

const product = [
  { title: "Overview", description: "See how it all fits together" },
  { title: "Changelog", description: "What shipped this week" },
  { title: "Roadmap", description: "What's coming next" },
]

const ChakraLogo = () => (
  <svg width="24" height="24" viewBox="7 7 46 41" aria-hidden="true">
    <path
      d="M52.3884 27.3841L42.5262 25.5449L41.3976 27.5146L38.6202 32.3621L31.4085 44.9486C31.0927 45.4997 30.2599 45.273 30.2599 44.6359V34.058V32.9096C30.2599 32.3134 29.8429 31.8006 29.2648 31.6862L18.029 29.4613L7.97119 27.6077C7.98647 28.1343 8.10986 28.6585 8.34483 29.1435L16.6458 43.6638C17.804 45.6897 19.9423 46.936 22.2547 46.9329L38.1738 46.9116C40.4851 46.9085 42.6192 45.6578 43.7725 43.6305L51.8964 29.3501C52.2428 28.7428 52.4056 28.0616 52.3884 27.3841Z"
      fill="url(#chakra-logo-a)"
    />
    <path
      d="M19.1607 27.4822L21.9424 22.6162L29.1112 10.076C29.4266 9.5243 30.2601 9.75076 30.2601 10.3882V22.1082C30.2601 22.7052 30.6781 23.2183 31.2571 23.3321L42.5263 25.5453L52.3885 27.3844C52.3759 26.8868 52.2651 26.3917 52.0564 25.9288C52.0073 25.8199 51.9547 25.7122 51.8947 25.6073L43.7605 11.3419C42.6048 9.31506 40.4684 8.06641 38.1565 8.06641H22.183C19.8673 8.06641 17.7282 9.31898 16.5739 11.3509L8.4628 25.6282C8.44413 25.6609 8.42792 25.6946 8.41031 25.7278C8.09892 26.3138 7.95257 26.9625 7.97132 27.6081L18.0292 29.4617L19.1607 27.4822Z"
      fill="url(#chakra-logo-b)"
    />
    <defs>
      <linearGradient
        id="chakra-logo-a"
        x1="51.46"
        y1="36.12"
        x2="8.77"
        y2="36.52"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#3585A3" />
        <stop offset="1" stopColor="#00DEAE" />
      </linearGradient>
      <linearGradient
        id="chakra-logo-b"
        x1="10.12"
        y1="19.03"
        x2="48.05"
        y2="18.05"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#3585A3" />
        <stop offset="1" stopColor="#00DEAE" />
      </linearGradient>
    </defs>
  </svg>
)
