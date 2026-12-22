"use client"

import {
  AbsoluteCenter,
  Badge,
  Button,
  Card,
  HStack,
  ProgressCircle,
  SimpleGrid,
  Stat,
  Switch,
  Text,
  useTour,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef } from "react"

export const TourWithSpotlight = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const tour = useTour({
    spotlightOffset: { x: 8, y: 8 },
    spotlightRadius: 48,
    steps: [
      {
        id: "requests",
        type: "tooltip",
        target: target("requests"),
        title: "Watch your usage",
        description: "You've used 77% of this month's requests.",
        actions: [{ label: "Next", action: "next" }],
      },
      {
        id: "top-up",
        type: "tooltip",
        backdrop: false,
        target: target("top-up"),
        title: "New: auto top-up",
        description: "Add credits before you run out.",
        actions: [{ label: "Got it", action: "dismiss" }],
      },
    ],
  })

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title>Billing</Card.Title>
        <Button size="sm" variant="outline" onClick={() => tour.start()}>
          Take the tour
        </Button>
      </Card.Header>
      <Card.Body gap="6">
        <SimpleGrid minChildWidth="12rem" gap="6">
          {meters.map((meter) => (
            <HStack key={meter.id} gap="4">
              <ProgressCircle.Root
                data-tour={meter.id}
                size="lg"
                value={meter.value}
                colorPalette={meter.color}
              >
                <ProgressCircle.Circle>
                  <ProgressCircle.Track />
                  <ProgressCircle.Range />
                </ProgressCircle.Circle>
                <AbsoluteCenter>
                  <ProgressCircle.ValueText />
                </AbsoluteCenter>
              </ProgressCircle.Root>
              <Stat.Root>
                <Stat.Label>{meter.label}</Stat.Label>
                <Stat.ValueText alignItems="baseline" whiteSpace="nowrap">
                  {meter.used} <Stat.ValueUnit>/ {meter.total}</Stat.ValueUnit>
                </Stat.ValueText>
              </Stat.Root>
            </HStack>
          ))}
        </SimpleGrid>
        <HStack
          justify="space-between"
          wrap="wrap"
          gap="3"
          borderTopWidth="1px"
          pt="4"
        >
          <Text>
            Pro plan · $29/month{" "}
            <Text as="span" color="fg.muted">
              · Renews January 1
            </Text>
          </Text>
          <Switch.Root data-tour="top-up">
            <Switch.HiddenInput />
            <Switch.Control />
            <Switch.Label whiteSpace="nowrap">
              Auto top-up <Badge colorPalette="purple">New</Badge>
            </Switch.Label>
          </Switch.Root>
        </HStack>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}

const meters = [
  {
    id: "requests",
    label: "API requests",
    used: "3,840",
    total: "5,000",
    value: 77,
    color: "orange",
  },
  {
    id: "storage",
    label: "Storage",
    used: "12",
    total: "50 GB",
    value: 24,
    color: "teal",
  },
  {
    id: "seats",
    label: "Seats",
    used: "8",
    total: "10",
    value: 80,
    color: "purple",
  },
]
