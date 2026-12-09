"use client"

import { Button, Card, type TourStep, VStack, useTour } from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"

export const TourWithSpotlight = () => {
  const tour = useTour({
    steps,
    spotlightOffset: { x: 16, y: 16 },
    spotlightRadius: 24,
  })

  return (
    <VStack gap="6" alignItems="flex-start">
      <Button size="sm" onClick={() => tour.start()}>
        Start Tour
      </Button>
      <Card.Root id="spotlight-card" size="sm" maxW="xs">
        <Card.Body>
          <Card.Title>Usage this month</Card.Title>
          <Card.Description>1,284 requests of 5,000</Card.Description>
        </Card.Body>
      </Card.Root>
      <Tour tour={tour} />
    </VStack>
  )
}

const steps: TourStep[] = [
  {
    id: "card",
    type: "tooltip",
    placement: "right",
    target: () => document.querySelector<HTMLElement>("#spotlight-card"),
    title: "Roomier spotlight",
    description:
      "spotlightOffset adds space around the target and spotlightRadius rounds the cutout.",
    actions: [{ label: "Done", action: "dismiss" }],
  },
]
