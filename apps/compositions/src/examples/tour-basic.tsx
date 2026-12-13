"use client"

import {
  Button,
  Card,
  HStack,
  Input,
  Stack,
  Text,
  type TourStep,
  useTour,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef } from "react"

export const TourBasic = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const tour = useTour({ steps: getSteps(target) })

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title>Inbox</Card.Title>
        <HStack>
          <Button size="sm" variant="outline" onClick={() => tour.start()}>
            Take the tour
          </Button>
          <Button size="sm" data-tour="compose">
            Compose
          </Button>
        </HStack>
      </Card.Header>
      <Card.Body gap="4">
        <Input data-tour="search" placeholder="Search mail" />
        <Stack data-tour="emails">
          <Text fontWeight="medium">Design review moved to Thursday</Text>
          <Text>Your December invoice is ready</Text>
          <Text>Re: Offsite agenda</Text>
        </Stack>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}

type Target = (id: string) => () => HTMLElement | null

const getSteps = (target: Target): TourStep[] => [
  {
    id: "welcome",
    type: "dialog",
    title: "Welcome to your inbox",
    description: "A quick look at the basics.",
    actions: [
      { label: "Skip", action: "skip" },
      { label: "Start", action: "next" },
    ],
  },
  {
    id: "compose",
    type: "tooltip",
    target: target("compose"),
    title: "Write an email",
    description: "Start a new message from here.",
    actions: [
      { label: "Back", action: "prev" },
      { label: "Next", action: "next" },
    ],
  },
  {
    id: "search",
    type: "tooltip",
    target: target("search"),
    title: "Find anything",
    description: "Search by sender, subject or words in the message.",
    actions: [
      { label: "Back", action: "prev" },
      { label: "Next", action: "next" },
    ],
  },
  {
    id: "emails",
    type: "tooltip",
    target: target("emails"),
    title: "Unread mail",
    description: "New messages stay bold until you open them.",
    actions: [
      { label: "Back", action: "prev" },
      { label: "Done", action: "dismiss" },
    ],
  },
]
