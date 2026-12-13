"use client"

import {
  Button,
  Card,
  ScrollArea,
  Stack,
  Text,
  useTour,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef } from "react"

export const TourWithScrollContainer = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const tour = useTour({
    scrollToTargetFn({ target }) {
      target.scrollIntoView({ block: "center", behavior: "smooth" })
    },
    steps: [
      {
        id: "latest",
        type: "tooltip",
        target: target("latest"),
        title: "What's new",
        description: "The newest release is always at the top.",
        actions: [{ label: "Next", action: "next" }],
      },
      {
        id: "breaking",
        type: "tooltip",
        target: target("breaking"),
        title: "Breaking changes",
        description: "The feed scrolled to bring this one into view.",
        actions: [{ label: "Done", action: "dismiss" }],
      },
    ],
  })

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title>Changelog</Card.Title>
        <Button size="sm" variant="outline" onClick={() => tour.start()}>
          Take the tour
        </Button>
      </Card.Header>
      <Card.Body>
        <ScrollArea.Root height="40">
          <ScrollArea.Viewport>
            <ScrollArea.Content>
              <Stack gap="4">
                {releases.map((release, index) => (
                  <Text
                    key={release.version}
                    data-tour={
                      index === 0
                        ? "latest"
                        : release.breaking
                          ? "breaking"
                          : undefined
                    }
                  >
                    <strong>{release.version}</strong> {release.notes}
                  </Text>
                ))}
              </Stack>
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar>
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}

const releases = [
  { version: "v2.4.0", notes: "Saved views and a faster search index." },
  { version: "v2.3.2", notes: "Fixed exports timing out on large boards." },
  { version: "v2.3.1", notes: "Keyboard shortcuts for moving cards." },
  { version: "v2.3.0", notes: "Comments now support mentions." },
  { version: "v2.2.0", notes: "Dark mode for the mobile app." },
  {
    version: "v2.0.0",
    notes: "Projects replace folders. Old links redirect for 90 days.",
    breaking: true,
  },
]
