"use client"

import {
  Button,
  Card,
  HStack,
  Stack,
  Text,
  isDismissedFromInside,
  useTour,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef, useState } from "react"

export const TourPreventInteraction = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const [deleted, setDeleted] = useState(false)

  const tour = useTour({
    preventInteraction: true,
    dismissable: isDismissedFromInside,
    steps: [
      {
        id: "delete",
        type: "tooltip",
        target: target("delete"),
        title: "Delete project",
        description: "Try clicking it. The tour blocks clicks while it's open.",
        actions: [{ label: "Done", action: "dismiss" }],
      },
    ],
  })

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title>Danger zone</Card.Title>
        <Button size="sm" variant="outline" onClick={() => tour.start()}>
          Take the tour
        </Button>
      </Card.Header>
      <Card.Body>
        <HStack justify="space-between">
          <Stack gap="0">
            <Text fontWeight="medium">
              {deleted ? "Project deleted" : "Delete project"}
            </Text>
            <Text color="fg.muted">Removes the project for everyone.</Text>
          </Stack>
          <Button
            size="sm"
            colorPalette="red"
            data-tour="delete"
            disabled={deleted}
            onClick={() => setDeleted(true)}
          >
            Delete
          </Button>
        </HStack>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}
