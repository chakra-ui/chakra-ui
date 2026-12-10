"use client"

import {
  Badge,
  Button,
  Card,
  HStack,
  type TourStep,
  VStack,
  useTour,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { LuSparkles } from "react-icons/lu"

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
      <HStack>
        <Button variant="outline" size="sm">
          Inbox
        </Button>
        <Button id="spotlight-ai" variant="outline" size="sm">
          <LuSparkles /> Ask AI
          <Badge size="xs" colorPalette="purple" variant="solid">
            New
          </Badge>
        </Button>
      </HStack>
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
    actions: [{ label: "Next", action: "next" }],
  },
  {
    id: "ai",
    type: "tooltip",
    backdrop: false,
    target: () => document.querySelector<HTMLElement>("#spotlight-ai"),
    title: "Ask AI is here",
    description:
      "This step has no backdrop, so the rest of the page stays visible.",
    actions: [{ label: "Got it", action: "dismiss" }],
  },
]
