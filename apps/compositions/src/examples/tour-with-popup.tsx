"use client"

import {
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  HStack,
  Menu,
  Portal,
  Stack,
  Text,
  isDismissedFromInside,
  useTour,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef, useState } from "react"
import { LuChevronDown } from "react-icons/lu"

export const TourWithPopup = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const [roles, setRoles] = useState(
    Object.fromEntries(members.map((m) => [m.email, m.role])),
  )

  const tour = useTour({
    dismissable: isDismissedFromInside,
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
        <Stack gap="4">
          {members.map((member, index) => (
            <HStack key={member.email} gap="3">
              <Avatar.Root>
                <Avatar.Image src={member.avatar} />
                <Avatar.Fallback name={member.name} />
              </Avatar.Root>
              <Box flex="1">
                <Text fontWeight="medium">{member.name}</Text>
                <Text color="fg.muted">{member.email}</Text>
              </Box>
              <Badge colorPalette={member.invited ? "orange" : "green"}>
                {member.invited ? "Invited" : "Active"}
              </Badge>
              <Menu.Root
                onSelect={(details) =>
                  setRoles((prev) => ({
                    ...prev,
                    [member.email]: details.value,
                  }))
                }
              >
                <Menu.Trigger asChild>
                  <Button
                    size="sm"
                    variant="outline"
                    data-tour={index === 1 ? "role" : undefined}
                  >
                    {roles[member.email]} <LuChevronDown />
                  </Button>
                </Menu.Trigger>
                <Portal>
                  <Menu.Positioner>
                    <Menu.Content>
                      <Menu.List>
                        <Menu.Item value="Admin">Admin</Menu.Item>
                        <Menu.Item value="Member">Member</Menu.Item>
                        <Menu.Item value="Viewer">Viewer</Menu.Item>
                      </Menu.List>
                    </Menu.Content>
                  </Menu.Positioner>
                </Portal>
              </Menu.Root>
            </HStack>
          ))}
        </Stack>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}

const members = [
  {
    name: "Maya Chen",
    email: "maya@acme.com",
    role: "Admin",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop&q=80",
  },
  {
    name: "Leo Park",
    email: "leo@acme.com",
    role: "Member",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&q=80",
  },
  {
    name: "Ava Okafor",
    email: "ava@acme.com",
    role: "Viewer",
    invited: true,
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=96&h=96&fit=crop&q=80",
  },
]
