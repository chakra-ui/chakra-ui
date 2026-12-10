"use client"

import {
  Box,
  Button,
  Card,
  Flex,
  HStack,
  Image,
  Progress,
  Stack,
  Tabs,
  Text,
  type TourStep,
  VStack,
  useTour,
  useTourContext,
  waitForElement,
  waitForEvent,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useMemo, useState } from "react"
import {
  LuFolder,
  LuHouse,
  LuPlus,
  LuSettings,
  LuUserPlus,
} from "react-icons/lu"

export const TourComposition = () => {
  const [tab, setTab] = useState("overview")
  const [projects, setProjects] = useState<string[]>([])
  const steps = useMemo(() => createSteps(setTab), [])
  const tour = useTour({ steps, closeOnInteractOutside: false })

  return (
    <Flex borderWidth="1px" rounded="l3" minH="md" overflow="hidden">
      <VStack
        as="nav"
        align="stretch"
        gap="1"
        p="3"
        w="44"
        borderEndWidth="1px"
        bg="bg.subtle"
      >
        <Text fontWeight="semibold" px="2" pb="2">
          Acme
        </Text>
        <Button variant="ghost" size="sm" justifyContent="flex-start">
          <LuHouse /> Home
        </Button>
        <Button variant="ghost" size="sm" justifyContent="flex-start">
          <LuFolder /> Projects
        </Button>
        <Button variant="ghost" size="sm" justifyContent="flex-start">
          <LuSettings /> Settings
        </Button>
        <Button
          id="tour-invite"
          variant="outline"
          size="sm"
          mt="auto"
          justifyContent="flex-start"
        >
          <LuUserPlus /> Invite team
        </Button>
      </VStack>

      <Box flex="1" p="4">
        <HStack justify="space-between" mb="4">
          <Text fontWeight="semibold">Dashboard</Text>
          <Button size="xs" variant="subtle" onClick={() => tour.start()}>
            Take the tour
          </Button>
        </HStack>

        <Tabs.Root value={tab} onValueChange={(e) => setTab(e.value)} size="sm">
          <Tabs.List>
            <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
            <Tabs.Trigger value="projects">Projects</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="overview">
            <Card.Root size="sm" variant="subtle">
              <Card.Body gap="2">
                <Text fontWeight="medium">Getting started</Text>
                <Progress.Root value={projects.length ? 100 : 50} size="xs">
                  <Progress.Track>
                    <Progress.Range />
                  </Progress.Track>
                </Progress.Root>
                <Text textStyle="xs" color="fg.muted">
                  {projects.length ? "2 of 2 done" : "1 of 2 done"}
                </Text>
              </Card.Body>
            </Card.Root>
          </Tabs.Content>
          <Tabs.Content value="projects">
            <Stack gap="2">
              <Button
                id="tour-new-project"
                size="sm"
                alignSelf="flex-start"
                onClick={() =>
                  setProjects((prev) => [...prev, `Project ${prev.length + 1}`])
                }
              >
                <LuPlus /> New project
              </Button>
              {projects.map((name, index) => (
                <Text
                  key={name}
                  id={index === 0 ? "tour-first-project" : undefined}
                  borderWidth="1px"
                  rounded="l2"
                  px="3"
                  py="2"
                >
                  {name}
                </Text>
              ))}
            </Stack>
          </Tabs.Content>
        </Tabs.Root>
      </Box>

      <Tour tour={tour}>
        <StepImage />
      </Tour>
    </Flex>
  )
}

const StepImage = () => {
  const { step } = useTourContext()
  if (!step?.meta?.image) return null
  return (
    <Image
      src={step.meta.image}
      alt=""
      order="-1"
      aspectRatio="16/9"
      objectFit="cover"
      rounded="l2"
      mb="2"
    />
  )
}

const createSteps = (setTab: (tab: string) => void): TourStep[] => [
  {
    id: "welcome",
    type: "dialog",
    title: "Welcome to Acme",
    description: "Who are you setting this up for?",
    meta: {
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=640&q=80",
    },
    actions: [
      { label: "Skip", action: "skip" },
      { label: "Just me", action: ({ goto }) => goto("projects") },
      { label: "My team", action: "next" },
    ],
  },
  {
    id: "invite",
    type: "tooltip",
    placement: "right",
    target: () => document.querySelector<HTMLElement>("#tour-invite"),
    title: "Bring your team",
    description: "Invite teammates now or any time from the sidebar.",
    actions: [{ label: "Next", action: "next" }],
  },
  {
    id: "projects",
    type: "tooltip",
    target: () => document.querySelector<HTMLElement>("#tour-new-project"),
    title: "Create your first project",
    description: "Click the button. The tour moves on when you do.",
    effect({ next, show, target }) {
      setTab("projects")
      const [ready, cancelReady] = waitForElement(target!, { timeout: 3000 })
      let cancelClick = () => {}
      ready.then(() => {
        show()
        const [clicked, cancel] = waitForEvent(target, "click")
        cancelClick = cancel
        clicked.then(next)
      })
      return () => {
        cancelReady()
        cancelClick()
      }
    },
  },
  {
    id: "project",
    type: "tooltip",
    backdrop: false,
    target: () => document.querySelector<HTMLElement>("#tour-first-project"),
    title: "There it is",
    description: "Open a project to add files and notes.",
    effect({ show }) {
      const [promise, cancel] = waitForElement(
        () => document.querySelector<HTMLElement>("#tour-first-project"),
        { timeout: 3000 },
      )
      promise.then(show)
      return cancel
    },
    actions: [{ label: "Next", action: "next" }],
  },
  {
    id: "next-up",
    type: "floating",
    title: "Next up: connect GitHub",
    description:
      "Sync issues into your projects. You'll find it in Settings when you're ready.",
    actions: [{ label: "Done", action: "dismiss" }],
  },
]
