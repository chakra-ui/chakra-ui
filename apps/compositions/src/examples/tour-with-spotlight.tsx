"use client"

import {
  Badge,
  Button,
  Card,
  HStack,
  Progress,
  useTour,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef } from "react"

export const TourWithSpotlight = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const tour = useTour({
    spotlightOffset: { x: 12, y: 12 },
    spotlightRadius: 16,
    steps: [
      {
        id: "usage",
        type: "tooltip",
        target: target("usage"),
        title: "Your usage",
        description: "A roomier, rounded spotlight around the meter.",
        actions: [{ label: "Next", action: "next" }],
      },
      {
        id: "top-up",
        type: "tooltip",
        backdrop: false,
        target: target("top-up"),
        title: "New: auto top-up",
        description: "This step has no backdrop, so the page stays visible.",
        actions: [{ label: "Got it", action: "dismiss" }],
      },
    ],
  })

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title>Billing</Card.Title>
        <Button size="sm" variant="outline" onClick={() => tour.start()}>
          Take the tour
        </Button>
      </Card.Header>
      <Card.Body gap="6">
        <Progress.Root data-tour="usage" value={77}>
          <HStack justify="space-between">
            <Progress.Label>API requests</Progress.Label>
            <Progress.ValueText>3,840 / 5,000</Progress.ValueText>
          </HStack>
          <Progress.Track mt="2">
            <Progress.Range />
          </Progress.Track>
        </Progress.Root>
        <Button size="sm" variant="outline" data-tour="top-up" alignSelf="end">
          Auto top-up <Badge colorPalette="purple">New</Badge>
        </Button>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}
