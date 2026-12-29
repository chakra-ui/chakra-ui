"use client"

import {
  Button,
  Card,
  Field,
  Input,
  TagsInput,
  isDismissedFromInside,
  useTour,
  waitForElement,
  waitForElementValue,
  waitForEvent,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef } from "react"

export const TourWaitForAction = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (selector: string) => () =>
    ref.current?.querySelector<HTMLElement>(selector) ?? null

  const tour = useTour({
    dismissable: isDismissedFromInside,
    steps: [
      {
        id: "name",
        type: "tooltip",
        target: target("[data-tour=name]"),
        title: "Name your workspace",
        description: 'Type "Acme" to continue.',
        effect({ next, show }) {
          show()
          const [promise, cancel] = waitForElementValue(
            () => target("[data-tour=name]")() as HTMLInputElement | null,
            "Acme",
            { timeout: Infinity },
          )
          promise.then(next, () => {})
          return cancel
        },
      },
      {
        id: "invite",
        type: "tooltip",
        target: target("[data-tour=invite]"),
        title: "Invite a teammate",
        description: "Type an email and press Enter.",
        effect({ next, show }) {
          show()
          const [promise, cancel] = waitForElement(
            target("[data-tags-input-item]"),
            { timeout: Infinity },
          )
          promise.then(next, () => {})
          return cancel
        },
      },
      {
        id: "create",
        type: "tooltip",
        target: target("[data-tour=create]"),
        title: "Create it",
        description: "Click Create workspace to finish.",
        effect({ next, show, target }) {
          show()
          const [promise, cancel] = waitForEvent(target, "click")
          promise.then(next, () => {})
          return cancel
        },
      },
    ],
  })

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title>Create your workspace</Card.Title>
        <Button size="sm" variant="outline" onClick={() => tour.start()}>
          Take the tour
        </Button>
      </Card.Header>
      <Card.Body gap="4">
        <Field.Root>
          <Field.Label>Workspace name</Field.Label>
          <Input data-tour="name" placeholder="Acme" />
        </Field.Root>
        <TagsInput.Root data-tour="invite">
          <TagsInput.Label>Invite teammates</TagsInput.Label>
          <TagsInput.Control>
            <TagsInput.Items />
            <TagsInput.Input placeholder="name@company.com" />
          </TagsInput.Control>
        </TagsInput.Root>
        <Button data-tour="create" alignSelf="flex-end">
          Create workspace
        </Button>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}
