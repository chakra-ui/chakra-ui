"use client"

import {
  Button,
  Code,
  HStack,
  type TourStep,
  VStack,
  useTour,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useState } from "react"

export const TourStartAtStep = () => {
  const [lastStep, setLastStep] = useState<string | null>(null)
  const tour = useTour({
    steps,
    onStepChange: ({ stepId }) => setLastStep(stepId),
  })

  return (
    <VStack gap="4" alignItems="flex-start">
      <HStack>
        <Button size="sm" onClick={() => tour.start()}>
          Start
        </Button>
        <Button size="sm" variant="outline" onClick={() => tour.start("share")}>
          Start at Share
        </Button>
        <Button
          size="sm"
          variant="outline"
          disabled={!lastStep}
          onClick={() => tour.start(lastStep ?? undefined)}
        >
          Resume
        </Button>
      </HStack>
      <Code>last step: {lastStep ?? "none"}</Code>
      <HStack gap="3">
        {steps.map((step) => (
          <Button
            key={step.id}
            id={`start-${step.id}`}
            variant="outline"
            size="sm"
          >
            {step.title}
          </Button>
        ))}
      </HStack>
      <Tour tour={tour} />
    </VStack>
  )
}

const steps: TourStep[] = ["files", "share", "settings"].map((id, index) => ({
  id,
  type: "tooltip",
  target: () => document.querySelector<HTMLElement>(`#start-${id}`),
  title: id[0].toUpperCase() + id.slice(1),
  description: `Step ${index + 1} of 3.`,
  actions: [
    { label: "Previous", action: "prev" },
    { label: "Next", action: "next" },
  ],
}))
