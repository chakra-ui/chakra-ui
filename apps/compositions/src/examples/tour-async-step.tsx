"use client"

import {
  Button,
  type TourStep,
  VStack,
  useTour,
  waitForPromise,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"

export const TourAsyncStep = () => {
  const tour = useTour({ steps })

  return (
    <VStack gap="4" alignItems="flex-start">
      <Button size="sm" onClick={() => tour.start()}>
        Start Tour
      </Button>
      <Tour tour={tour} />
    </VStack>
  )
}

// Stands in for a request to your API
const fetchPlan = (signal: AbortSignal) =>
  new Promise<{ plan: string; seats: number }>((resolve, reject) => {
    const id = setTimeout(() => resolve({ plan: "Pro", seats: 12 }), 1000)
    signal.addEventListener("abort", () => {
      clearTimeout(id)
      reject(signal.reason)
    })
  })

const steps: TourStep[] = [
  {
    id: "plan",
    type: "dialog",
    title: "Loading your plan…",
    description: "This takes a second.",
    effect({ show, update }) {
      const controller = new AbortController()
      const [promise, cancel] = waitForPromise(
        fetchPlan(controller.signal),
        controller,
        5000,
      )
      promise
        .then((data) => {
          update({
            title: `You're on the ${data.plan} plan`,
            description: `Your workspace has ${data.seats} seats.`,
          })
          show()
        })
        .catch(() => {
          // The tour moved on before the request finished
          if (controller.signal.aborted) return
          controller.abort()
          update({
            title: "Couldn't load your plan",
            description: "Check your connection and try again.",
          })
          show()
        })
      return cancel
    },
    actions: [{ label: "Done", action: "dismiss" }],
  },
]
