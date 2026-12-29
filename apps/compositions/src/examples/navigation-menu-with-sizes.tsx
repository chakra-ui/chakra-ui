import { For, NavigationMenu, Stack } from "@chakra-ui/react"

export const NavigationMenuWithSizes = () => {
  return (
    <Stack gap="6">
      <For each={["sm", "md", "lg"]}>
        {(size) => (
          <NavigationMenu.Root key={size} size={size}>
            <NavigationMenu.List>
              {links.map((link) => (
                <NavigationMenu.Item key={link.value} value={link.value}>
                  <NavigationMenu.Link href="#" current={link.current}>
                    {link.label}
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
              ))}
            </NavigationMenu.List>
          </NavigationMenu.Root>
        )}
      </For>
    </Stack>
  )
}

const links = [
  { value: "home", label: "Home" },
  { value: "pricing", label: "Pricing", current: true },
  { value: "blog", label: "Blog" },
]
