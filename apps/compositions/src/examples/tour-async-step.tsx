"use client"

import {
  Button,
  Card,
  HStack,
  Image,
  Input,
  Skeleton,
  useTour,
  waitForPromise,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef, useState } from "react"
import { LuSparkles } from "react-icons/lu"

export const TourAsyncStep = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const [image, setImage] = useState<"idle" | "loading" | "done">("idle")

  // Stands in for a request to your API
  const generate = (signal: AbortSignal) =>
    new Promise<void>((resolve, reject) => {
      setImage("loading")
      const id = setTimeout(() => {
        setImage("done")
        resolve()
      }, 1500)
      signal.addEventListener("abort", () => {
        clearTimeout(id)
        setImage("idle")
        reject(signal.reason)
      })
    })

  const tour = useTour({
    steps: [
      {
        id: "generate",
        type: "tooltip",
        target: target("generate"),
        title: "Describe it, then generate",
        description: "We'll make an image from your prompt.",
        actions: [{ label: "Generate", action: "next" }],
      },
      {
        id: "result",
        type: "tooltip",
        placement: "top",
        target: target("result"),
        title: "Here it is",
        description: "This step waited for the image to finish.",
        effect({ show, dismiss }) {
          const controller = new AbortController()
          const [promise, cancel] = waitForPromise(
            generate(controller.signal),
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
        <Card.Title>Image studio</Card.Title>
        <Button size="sm" variant="outline" onClick={() => tour.start()}>
          Take the tour
        </Button>
      </Card.Header>
      <Card.Body gap="4">
        <HStack>
          <Input defaultValue="A calm lake between mountains at sunrise" />
          <Button data-tour="generate">
            <LuSparkles /> Generate
          </Button>
        </HStack>
        {image === "loading" && <Skeleton aspectRatio="16/9" rounded="l2" />}
        {image === "done" && (
          <Image
            data-tour="result"
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&h=450&fit=crop&q=80"
            alt="Generated landscape"
            aspectRatio="16/9"
            rounded="l2"
          />
        )}
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}
