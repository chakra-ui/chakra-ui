"use client"

import {
  Button,
  Card,
  HStack,
  Image,
  Steps,
  type TourStep,
  useTour,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef, useState } from "react"

export const TourStartAtStep = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const [lastStep, setLastStep] = useState<string | null>(null)

  const tour = useTour({
    steps: lessons.map(
      (lesson, index): TourStep => ({
        id: lesson.id,
        type: "tooltip",
        target: target(lesson.id),
        title: lesson.title,
        description: lesson.description,
        actions: [
          { label: "Back", action: "previous" },
          index === lessons.length - 1
            ? { label: "Done", action: "dismiss" }
            : { label: "Next", action: "next" },
        ],
      }),
    ),
    onStepChange: ({ stepId }) => setLastStep(stepId),
  })

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title>Intro to design systems</Card.Title>
        <HStack>
          <Button size="sm" variant="outline" onClick={() => tour.start()}>
            Take the tour
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => tour.start("tokens")}
          >
            Start at lesson 2
          </Button>
          <Button
            size="sm"
            disabled={!lastStep}
            onClick={() => tour.start(lastStep ?? undefined)}
          >
            Resume
          </Button>
        </HStack>
      </Card.Header>
      <Card.Body gap="6">
        <Steps.Root defaultValue="tokens" items={lessons}>
          <Steps.List>
            {lessons.map((lesson) => (
              <Steps.Item
                key={lesson.id}
                value={lesson.id}
                data-tour={lesson.id}
              >
                <Steps.Indicator />
                <Steps.Title>{lesson.title}</Steps.Title>
                <Steps.Separator />
              </Steps.Item>
            ))}
          </Steps.List>
        </Steps.Root>
        <Image
          src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900&h=400&fit=crop&q=80"
          alt="Lesson preview"
          aspectRatio="21/9"
          rounded="l2"
        />
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}

const lessons = [
  {
    id: "why",
    value: "why",
    completed: true,
    title: "Why design systems",
    description: "What a shared system saves your team.",
  },
  {
    id: "tokens",
    value: "tokens",
    title: "Design tokens",
    description: "Colors, spacing and type as named values.",
  },
  {
    id: "components",
    value: "components",
    title: "Components",
    description: "Turn tokens into reusable parts.",
  },
]
