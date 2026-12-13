"use client"

import {
  Button,
  Card,
  HStack,
  Skeleton,
  Stack,
  Text,
  useTour,
  waitForPromise,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef, useState } from "react"

export const TourAsyncStep = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const [summary, setSummary] = useState<"idle" | "loading" | "done">("idle")

  // Stands in for a request to your API
  const summarize = (signal: AbortSignal) =>
    new Promise<void>((resolve, reject) => {
      setSummary("loading")
      const id = setTimeout(() => {
        setSummary("done")
        resolve()
      }, 1500)
      signal.addEventListener("abort", () => {
        clearTimeout(id)
        setSummary("idle")
        reject(signal.reason)
      })
    })

  const tour = useTour({
    steps: [
      {
        id: "summarize",
        type: "tooltip",
        target: target("summarize"),
        title: "Catch up fast",
        description: "Summarize turns a long thread into a few lines.",
        actions: [{ label: "Summarize", action: "next" }],
      },
      {
        id: "summary",
        type: "tooltip",
        target: target("summary"),
        title: "Your summary",
        description: "This step waited for the summary to load.",
        effect({ show, dismiss }) {
          const controller = new AbortController()
          const [promise, cancel] = waitForPromise(
            summarize(controller.signal),
            controller,
            10_000,
          )
          promise.then(show, (error) => {
            if (error?.name !== "AbortError") dismiss()
          })
          return cancel
        },
        actions: [{ label: "Done", action: "dismiss" }],
      },
    ],
  })

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title>Refund request #4821</Card.Title>
        <HStack>
          <Button size="sm" variant="outline" onClick={() => tour.start()}>
            Take the tour
          </Button>
          <Button size="sm" data-tour="summarize">
            Summarize
          </Button>
        </HStack>
      </Card.Header>
      <Card.Body gap="4">
        {summary === "loading" && <Skeleton height="10" />}
        {summary === "done" && (
          <Text data-tour="summary" bg="bg.muted" p="3" rounded="l2">
            Charged twice in November. A refund is on its way.
          </Text>
        )}
        <Stack>
          <Text>Priya: I was charged twice for my November plan.</Text>
          <Text>Sam: Sorry about that! Checking with billing.</Text>
          <Text>Sam: Confirmed. Your refund is on its way.</Text>
        </Stack>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}
