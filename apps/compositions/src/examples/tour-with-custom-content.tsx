"use client"

import {
  Button,
  Card,
  Checkbox,
  Portal,
  Progress,
  Stack,
  Text,
  Tour,
  type TourStep,
  useTour,
} from "@chakra-ui/react"
import { CloseButton } from "compositions/ui/close-button"
import { useRef } from "react"

export const TourWithCustomContent = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const tour = useTour({ steps: getSteps(target) })

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title data-tour="streak">Today · 12 day streak</Card.Title>
        <Button size="sm" variant="outline" onClick={() => tour.start()}>
          Take the tour
        </Button>
      </Card.Header>
      <Card.Body>
        <Stack data-tour="habits" align="flex-start">
          {habits.map((habit) => (
            <Checkbox.Root key={habit}>
              <Checkbox.HiddenInput />
              <Checkbox.Control />
              <Checkbox.Label>{habit}</Checkbox.Label>
            </Checkbox.Root>
          ))}
        </Stack>
      </Card.Body>

      <Tour.Root tour={tour}>
        <Portal>
          <Tour.Backdrop />
          <Tour.Spotlight />
          <Tour.Positioner>
            <Tour.Content>
              <Tour.Arrow>
                <Tour.ArrowTip />
              </Tour.Arrow>
              <Tour.CloseTrigger asChild>
                <CloseButton size="sm" />
              </Tour.CloseTrigger>
              <Tour.Context>
                {(api) => (
                  <Progress.Root size="xs" value={api.getProgressPercent()}>
                    <Progress.Track>
                      <Progress.Range />
                    </Progress.Track>
                  </Progress.Root>
                )}
              </Tour.Context>
              <Tour.Title />
              <Tour.Description />
              <Tour.Context>
                {(api) =>
                  api.step?.meta?.tip && (
                    <Text color="fg.muted">Tip: {api.step.meta.tip}</Text>
                  )
                }
              </Tour.Context>
              <Tour.Control>
                <Tour.Actions>
                  {(actions) =>
                    actions.map((action) => (
                      <Tour.ActionTrigger
                        key={action.label}
                        action={action}
                        asChild
                      >
                        <Button size="sm" variant="outline">
                          {action.label}
                        </Button>
                      </Tour.ActionTrigger>
                    ))
                  }
                </Tour.Actions>
              </Tour.Control>
            </Tour.Content>
          </Tour.Positioner>
        </Portal>
      </Tour.Root>
    </Card.Root>
  )
}

const habits = ["Drink water", "Read for 20 minutes", "Walk 6,000 steps"]

type Target = (id: string) => () => HTMLElement | null

const getSteps = (target: Target): TourStep[] => [
  {
    id: "habits",
    type: "tooltip",
    target: target("habits"),
    title: "Check off habits",
    description: "Tick a habit when you've done it today.",
    meta: { tip: "Habits reset at midnight." },
    actions: [{ label: "Next", action: "next" }],
  },
  {
    id: "streak",
    type: "tooltip",
    target: target("streak"),
    title: "Keep your streak",
    description: "Finish every habit to add a day.",
    actions: [
      { label: "Back", action: "previous" },
      { label: "Done", action: "dismiss" },
    ],
  },
]
