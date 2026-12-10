"use client"

import {
  Box,
  Button,
  HStack,
  Image,
  Portal,
  Stack,
  Text,
  Tour,
  type TourStep,
  VStack,
  useTour,
} from "@chakra-ui/react"
import { CloseButton } from "compositions/ui/close-button"

export const TourWithCustomContent = () => {
  const tour = useTour({ steps })

  return (
    <VStack gap="4" alignItems="stretch" maxW="md">
      <Button size="sm" alignSelf="flex-start" onClick={() => tour.start()}>
        Start Tour
      </Button>

      <Stack gap="3">
        <Box id="step-create" p="3" borderWidth="1px" borderRadius="md">
          <Text fontWeight="medium" textStyle="sm">
            Create Project
          </Text>
          <Text textStyle="xs" color="fg.muted">
            Start a new project from scratch or use a template.
          </Text>
        </Box>
        <Box id="step-invite" p="3" borderWidth="1px" borderRadius="md">
          <Text fontWeight="medium" textStyle="sm">
            Invite Team
          </Text>
          <Text textStyle="xs" color="fg.muted">
            Add collaborators by email to start working together.
          </Text>
        </Box>
      </Stack>

      <Tour.Root tour={tour}>
        <Portal>
          <Tour.Backdrop />
          <Tour.Spotlight />
          <Tour.Positioner>
            <Tour.Content>
              <Tour.Arrow>
                <Tour.ArrowTip />
              </Tour.Arrow>
              <Tour.CloseTrigger asChild>
                <CloseButton size="sm" />
              </Tour.CloseTrigger>
              <HStack justify="space-between" mb="2" pe="8">
                <Tour.ProgressText />
                <Tour.Context>
                  {(api) => (
                    <Text textStyle="xs" color="fg.subtle">
                      {Math.round(api.getProgressPercent())}%
                    </Text>
                  )}
                </Tour.Context>
              </HStack>
              <Tour.Context>
                {(api) =>
                  api.step?.meta?.image && (
                    <Image
                      src={api.step.meta.image}
                      alt=""
                      aspectRatio="16/9"
                      objectFit="cover"
                      rounded="l2"
                      mb="2"
                    />
                  )
                }
              </Tour.Context>
              <Tour.Title />
              <Tour.Description />
              <Tour.Control>
                <Tour.Actions>
                  {(actions) =>
                    actions.map((action) => (
                      <Tour.ActionTrigger
                        key={action.label}
                        action={action}
                        asChild
                      >
                        <Button size="sm" variant="outline">
                          {action.label}
                        </Button>
                      </Tour.ActionTrigger>
                    ))
                  }
                </Tour.Actions>
              </Tour.Control>
            </Tour.Content>
          </Tour.Positioner>
        </Portal>
      </Tour.Root>
    </VStack>
  )
}

const steps: TourStep[] = [
  {
    id: "welcome",
    type: "dialog",
    title: "Welcome to your workspace",
    description: "Here's a quick look at the two things you'll do first.",
    meta: {
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=640&q=80",
    },
    actions: [{ label: "Next", action: "next" }],
  },
  {
    id: "create",
    type: "tooltip",
    target: () => document.querySelector<HTMLElement>("#step-create"),
    placement: "right",
    title: "Create a Project",
    description:
      "Start here. Choose a blank project or pick from one of our starter templates.",
    actions: [
      { label: "Previous", action: "prev" },
      { label: "Next", action: "next" },
    ],
  },
  {
    id: "invite",
    type: "tooltip",
    target: () => document.querySelector<HTMLElement>("#step-invite"),
    placement: "right",
    title: "Invite Your Team",
    description:
      "Add team members to collaborate. They'll get an email invite with access to the project.",
    actions: [
      { label: "Previous", action: "prev" },
      { label: "Done", action: "dismiss" },
    ],
  },
]
