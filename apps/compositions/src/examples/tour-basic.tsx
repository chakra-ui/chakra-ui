"use client"

import {
  Box,
  Button,
  Card,
  HStack,
  IconButton,
  Image,
  Slider,
  Stack,
  Text,
  type TourStep,
  useTour,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef, useState } from "react"
import {
  LuListMusic,
  LuPause,
  LuPlay,
  LuSkipBack,
  LuSkipForward,
  LuVolume2,
} from "react-icons/lu"

export const TourBasic = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const tour = useTour({ steps: getSteps(target) })
  const [playing, setPlaying] = useState(false)

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title>Now playing</Card.Title>
        <Button size="sm" variant="outline" onClick={() => tour.start()}>
          Take the tour
        </Button>
      </Card.Header>
      <Card.Body gap="5">
        <HStack gap="4">
          <Image
            data-tour="cover"
            src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop&q=80"
            alt="Album cover"
            boxSize="20"
            rounded="l2"
          />
          <Box>
            <Text fontWeight="semibold">One (Live At Church)</Text>
            <Text color="fg.muted">Bethel Music, Brooke Ligertwood</Text>
          </Box>
        </HStack>

        <Stack gap="1" data-tour="seek">
          <Slider.Root
            size="sm"
            defaultValue={[35]}
            getAriaLabel={() => "Seek"}
          >
            <Slider.Control>
              <Slider.Track>
                <Slider.Range />
              </Slider.Track>
              <Slider.Thumbs />
            </Slider.Control>
          </Slider.Root>
          <HStack justify="space-between" textStyle="xs" color="fg.muted">
            <Text>1:18</Text>
            <Text>3:42</Text>
          </HStack>
        </Stack>

        <HStack justify="space-between">
          <HStack data-tour="volume" width="28">
            <LuVolume2 />
            <Slider.Root
              size="sm"
              flex="1"
              defaultValue={[70]}
              getAriaLabel={() => "Volume"}
            >
              <Slider.Control>
                <Slider.Track>
                  <Slider.Range />
                </Slider.Track>
              </Slider.Control>
            </Slider.Root>
          </HStack>

          <HStack>
            <IconButton aria-label="Previous" variant="ghost">
              <LuSkipBack />
            </IconButton>
            <IconButton
              data-tour="play"
              aria-label={playing ? "Pause" : "Play"}
              rounded="full"
              onClick={() => setPlaying(!playing)}
            >
              {playing ? <LuPause /> : <LuPlay />}
            </IconButton>
            <IconButton aria-label="Next" variant="ghost">
              <LuSkipForward />
            </IconButton>
          </HStack>

          <IconButton data-tour="queue" aria-label="Queue" variant="ghost">
            <LuListMusic />
          </IconButton>
        </HStack>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}

type Target = (id: string) => () => HTMLElement | null

const nav: TourStep["actions"] = [
  { label: "Back", action: "previous" },
  { label: "Next", action: "next" },
]

const getSteps = (target: Target): TourStep[] => [
  {
    id: "welcome",
    type: "dialog",
    title: "Meet your new player",
    description: "Four things to know before you press play.",
    actions: [
      { label: "Skip", action: "skip" },
      { label: "Show me", action: "next" },
    ],
  },
  {
    id: "cover",
    type: "tooltip",
    placement: "right",
    target: target("cover"),
    title: "The album",
    description: "Tap the cover to see the full tracklist.",
    actions: nav,
  },
  {
    id: "seek",
    type: "tooltip",
    target: target("seek"),
    title: "Skip ahead",
    description: "Drag the bar to jump to your favourite part.",
    actions: nav,
  },
  {
    id: "play",
    type: "tooltip",
    target: target("play"),
    title: "Play and pause",
    description: "Or press Space from anywhere.",
    actions: nav,
  },
  {
    id: "queue",
    type: "tooltip",
    placement: "left",
    target: target("queue"),
    title: "Up next",
    description: "See and reorder what plays after this song.",
    actions: [
      { label: "Back", action: "previous" },
      { label: "Done", action: "dismiss" },
    ],
  },
]
