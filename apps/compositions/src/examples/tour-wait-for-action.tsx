"use client"

import {
  Button,
  Field,
  Input,
  Stack,
  Text,
  type TourStep,
  useTour,
  waitForElement,
  waitForElementValue,
  waitForEvent,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useState } from "react"

export const TourWaitForAction = () => {
  const [created, setCreated] = useState(false)
  const tour = useTour({ steps })

  return (
    <Stack gap="4" maxW="sm">
      <Button size="sm" alignSelf="flex-start" onClick={() => tour.start()}>
        Start Tour
      </Button>

      <Field.Root>
        <Field.Label>Workspace name</Field.Label>
        <Input id="workspace-name" placeholder="Type acme" />
      </Field.Root>

      <Button
        id="create-workspace"
        variant="outline"
        alignSelf="flex-start"
        onClick={() => setCreated(true)}
      >
        Create workspace
      </Button>

      {created && (
        <Text id="new-workspace" borderWidth="1px" rounded="l2" px="3" py="2">
          acme
        </Text>
      )}

      <Tour tour={tour} />
    </Stack>
  )
}

const steps: TourStep[] = [
  {
    id: "name",
    type: "tooltip",
    target: () => document.querySelector<HTMLInputElement>("#workspace-name"),
    title: "Name your workspace",
    description: 'Type "acme" to continue.',
    effect({ next, show }) {
      show()
      const [promise, cancel] = waitForElementValue(
        () => document.querySelector<HTMLInputElement>("#workspace-name"),
        "acme",
        { timeout: 60_000 },
      )
      promise.then(next)
      return cancel
    },
  },
  {
    id: "create",
    type: "tooltip",
    target: () => document.querySelector<HTMLElement>("#create-workspace"),
    title: "Create it",
    description: "Click the button to finish.",
    effect({ next, show, target }) {
      show()
      const [promise, cancel] = waitForEvent(target, "click")
      promise.then(next)
      return cancel
    },
  },
  {
    id: "workspace",
    type: "tooltip",
    target: () => document.querySelector<HTMLElement>("#new-workspace"),
    title: "There it is",
    description: "This step waited for the new workspace to appear.",
    effect({ show }) {
      const [promise, cancel] = waitForElement(
        () => document.querySelector<HTMLElement>("#new-workspace"),
        { timeout: 3000 },
      )
      promise.then(show)
      return cancel
    },
    actions: [{ label: "Done", action: "dismiss" }],
  },
]
