"use client"

import { Button, HStack, type TourStep, useTour } from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useState } from "react"

type Size = "sm" | "md" | "lg"

export const TourWithSizes = () => {
  const [size, setSize] = useState<Size>("md")
  const tour = useTour({ steps })

  return (
    <HStack gap="3">
      {(["sm", "md", "lg"] as const).map((s) => (
        <Button
          key={s}
          id={`size-${s}`}
          size="sm"
          variant="outline"
          onClick={() => {
            setSize(s)
            tour.start(s)
          }}
        >
          Size {s}
        </Button>
      ))}
      <Tour tour={tour} size={size} />
    </HStack>
  )
}

const steps: TourStep[] = (["sm", "md", "lg"] as const).map((s) => ({
  id: s,
  type: "tooltip",
  target: () => document.querySelector<HTMLElement>(`#size-${s}`),
  title: `Size ${s}`,
  description: "The size changes the width and padding of the content.",
  actions: [{ label: "Close", action: "dismiss" }],
}))
