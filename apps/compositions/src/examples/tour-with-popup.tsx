"use client"

import {
  Button,
  Card,
  HStack,
  Menu,
  Portal,
  Stack,
  Text,
  useTour,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef, useState } from "react"

export const TourWithPopup = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const [role, setRole] = useState("Member")

  const tour = useTour({
    closeOnInteractOutside: false,
    steps: [
      {
        id: "role",
        type: "tooltip",
        placement: "left",
        target: target("role"),
        title: "Change a role",
        description: "Open the menu and pick a role. The tour stays open.",
        actions: [{ label: "Done", action: "dismiss" }],
      },
    ],
  })

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title>Team members</Card.Title>
        <Button size="sm" variant="outline" onClick={() => tour.start()}>
          Take the tour
        </Button>
      </Card.Header>
      <Card.Body>
        <Stack>
          <HStack justify="space-between">
            <Text>Maya Chen</Text>
            <Text color="fg.muted">Admin</Text>
          </HStack>
          <HStack justify="space-between">
            <Text>Leo Park</Text>
            <Menu.Root onSelect={(details) => setRole(details.value)}>
              <Menu.Trigger asChild>
                <Button size="sm" variant="outline" data-tour="role">
                  {role}
                </Button>
              </Menu.Trigger>
              <Portal>
                <Menu.Positioner>
                  <Menu.Content>
                    <Menu.Item value="Admin">Admin</Menu.Item>
                    <Menu.Item value="Member">Member</Menu.Item>
                    <Menu.Item value="Viewer">Viewer</Menu.Item>
                  </Menu.Content>
                </Menu.Positioner>
              </Portal>
            </Menu.Root>
          </HStack>
        </Stack>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}
