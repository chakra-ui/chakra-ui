"use client"

import { NavigationMenu } from "@chakra-ui/react"

export const NavigationMenuWithCurrentLink = () => {
  const pathname = "/pricing"
  return (
    <NavigationMenu.Root minH="sm">
      <NavigationMenu.List>
        {links.map((link) => (
          <NavigationMenu.Item key={link.href} value={link.href}>
            <NavigationMenu.Link
              href={link.href}
              current={pathname === link.href}
              onClick={(e) => e.preventDefault()}
            >
              {link.label}
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>
    </NavigationMenu.Root>
  )
}

const links = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
]
