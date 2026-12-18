---
"@chakra-ui/panda-preset": minor
"@chakra-ui/react": minor
---

**[New] Navigation Menu**: Add a site navigation bar with dropdown panels, an
optional shared viewport that resizes between items, an active indicator, and a
trigger indicator that rotates when its panel opens. Comes with `subtle`,
`solid` and `plain` variants and `sm`, `md` and `lg` sizes.

```tsx
<NavigationMenu.Root>
  <NavigationMenu.List>
    <NavigationMenu.Item value="products">
      <NavigationMenu.Trigger>
        Products <NavigationMenu.TriggerIndicator />
      </NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <NavigationMenu.Link href="/analytics">Analytics</NavigationMenu.Link>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item value="pricing">
      <NavigationMenu.Link href="/pricing">Pricing</NavigationMenu.Link>
    </NavigationMenu.Item>
  </NavigationMenu.List>
  <NavigationMenu.ViewportPositioner>
    <NavigationMenu.Viewport />
  </NavigationMenu.ViewportPositioner>
</NavigationMenu.Root>
```
