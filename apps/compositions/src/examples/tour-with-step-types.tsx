"use client"

import {
  Badge,
  Button,
  Card,
  HStack,
  SimpleGrid,
  Stack,
  Text,
  useTour,
  waitForElement,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef, useState } from "react"

export const TourWithStepTypes = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const [added, setAdded] = useState(false)

  const tour = useTour({
    steps: [
      {
        id: "welcome",
        type: "dialog",
        title: "Your week at a glance",
        description: "Every meeting lives on this calendar.",
        actions: [{ label: "Next", action: "next" }],
      },
      {
        id: "new-event",
        type: "tooltip",
        target: target("new-event"),
        title: "Add an event",
        description: "Press Got it, then click New event.",
        actions: [{ label: "Got it", action: "next" }],
      },
      {
        id: "wait",
        type: "wait",
        title: "",
        description: "",
        effect({ next }) {
          const [promise, cancel] = waitForElement(target("event"))
          promise.then(next, () => {})
          return cancel
        },
      },
      {
        id: "tip",
        type: "floating",
        title: "Tip",
        description: "Drag an event to another day to move it.",
        actions: [{ label: "Done", action: "dismiss" }],
      },
    ],
  })

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title>This week</Card.Title>
        <HStack>
          <Button size="sm" variant="outline" onClick={() => tour.start()}>
            Take the tour
          </Button>
          <Button
            size="sm"
            data-tour="new-event"
            onClick={() => setAdded(true)}
          >
            New event
          </Button>
        </HStack>
      </Card.Header>
      <Card.Body>
        <SimpleGrid columns={5} gap="2">
          {days.map((day) => (
            <Stack key={day} minH="20">
              <Text color="fg.muted">{day}</Text>
              {day === "Mon" && <Badge>Standup</Badge>}
              {day === "Thu" && added && (
                <Badge data-tour="event" colorPalette="teal">
                  Focus time
                </Badge>
              )}
            </Stack>
          ))}
        </SimpleGrid>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
