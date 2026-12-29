---
"@chakra-ui/panda-preset": minor
"@chakra-ui/react": minor
---

**[New] Tour**: Add a component that guides users through your interface one
highlighted step at a time, with tooltip, dialog, floating and wait steps.

```tsx
const tour = useTour({ steps })

<Tour.Root tour={tour}>
  <Portal>
    <Tour.Backdrop />
    <Tour.Spotlight />
    <Tour.Positioner>
      <Tour.Content>
        <Tour.Title />
        <Tour.Description />
        <Tour.Control>
          <Tour.ProgressText />
          <Tour.Actions>
            {(actions) =>
              actions.map((action) => (
                <Tour.ActionTrigger key={action.label} action={action}>
                  {action.label}
                </Tour.ActionTrigger>
              ))
            }
          </Tour.Actions>
        </Tour.Control>
      </Tour.Content>
    </Tour.Positioner>
  </Portal>
</Tour.Root>
```
