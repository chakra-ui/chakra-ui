"use client"

import {
  Button,
  HStack,
  type TourStep,
  VStack,
  useTour,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"

export const TourWithCustomActions = () => {
  const tour = useTour({ steps })
  return (
    <VStack gap="4" alignItems="flex-start">
      <Button size="sm" onClick={() => tour.start()}>
        Start Tour
      </Button>
      <HStack gap="3">
        <Button id="actions-basics" variant="outline" size="sm">
          Basics
        </Button>
        <Button id="actions-api" variant="outline" size="sm">
          API keys
        </Button>
      </HStack>
      <Tour tour={tour} />
    </VStack>
  )
}

const steps: TourStep[] = [
  {
    id: "choose",
    type: "dialog",
    title: "Where do you want to start?",
    description: "Each button sends you to a different step.",
    actions: [
      { label: "I'm new", action: ({ goto }) => goto("basics") },
      { label: "I'm a developer", action: ({ goto }) => goto("api") },
    ],
  },
  {
    id: "basics",
    type: "tooltip",
    target: () => document.querySelector<HTMLElement>("#actions-basics"),
    title: "Start with the basics",
    description: "Learn how projects and teams fit together.",
    actions: [{ label: "Done", action: "dismiss" }],
  },
  {
    id: "api",
    type: "tooltip",
    target: () => document.querySelector<HTMLElement>("#actions-api"),
    title: "Create an API key",
    description: "Keys let your scripts talk to your workspace.",
    actions: [{ label: "Done", action: "dismiss" }],
  },
]
