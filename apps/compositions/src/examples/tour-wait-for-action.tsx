"use client"

import {
  Button,
  Card,
  HStack,
  Input,
  Stack,
  Text,
  useTour,
  waitForElement,
  waitForElementValue,
  waitForEvent,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef, useState } from "react"

export const TourWaitForAction = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const [todos, setTodos] = useState(["Book flights", "Renew passport"])
  const [draft, setDraft] = useState("")

  const tour = useTour({
    closeOnInteractOutside: false,
    steps: [
      {
        id: "input",
        type: "tooltip",
        target: target("input"),
        title: "Add a task",
        description: 'Type "Pack bags" to continue.',
        effect({ next, show }) {
          show()
          const [promise, cancel] = waitForElementValue(
            () => target("input")() as HTMLInputElement | null,
            "Pack bags",
          )
          promise.then(next, () => {})
          return cancel
        },
      },
      {
        id: "add",
        type: "tooltip",
        target: target("add"),
        title: "Save it",
        description: "Click Add to put it on your list.",
        effect({ next, show, target }) {
          show()
          const [promise, cancel] = waitForEvent(target, "click")
          promise.then(next, () => {})
          return cancel
        },
      },
      {
        id: "added",
        type: "tooltip",
        target: target("added"),
        title: "There it is",
        description: "This step waited for your task to appear.",
        effect({ show }) {
          const [promise, cancel] = waitForElement(target("added"))
          promise.then(show, () => {})
          return cancel
        },
        actions: [{ label: "Done", action: "dismiss" }],
      },
    ],
  })

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title>Trip to Lisbon</Card.Title>
        <Button size="sm" variant="outline" onClick={() => tour.start()}>
          Take the tour
        </Button>
      </Card.Header>
      <Card.Body gap="4">
        <Stack>
          {todos.map((todo) => (
            <Text
              key={todo}
              data-tour={todo === "Pack bags" ? "added" : undefined}
            >
              {todo}
            </Text>
          ))}
        </Stack>
        <HStack>
          <Input
            data-tour="input"
            placeholder="New task"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <Button
            data-tour="add"
            onClick={() => {
              setTodos((prev) => [...prev, draft])
              setDraft("")
            }}
          >
            Add
          </Button>
        </HStack>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}
