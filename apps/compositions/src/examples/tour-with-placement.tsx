"use client"

import { Button, Card, HStack, Text, useTour } from "@chakra-ui/react"
import { useEditor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { Control, RichTextEditor } from "compositions/ui/rich-text-editor"
import { Tour } from "compositions/ui/tour"
import { useRef } from "react"

export const TourWithPlacement = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const editor = useEditor({
    extensions: [StarterKit],
    content: "<p>Ship the new onboarding before the end of March.</p>",
    shouldRerenderOnTransaction: true,
    immediatelyRender: false,
  })

  const tour = useTour({
    steps: [
      {
        id: "toolbar",
        type: "tooltip",
        placement: "bottom-start",
        target: target("toolbar"),
        title: "bottom-start",
        description: "Format text with the toolbar.",
        actions: [{ label: "Next", action: "next" }],
      },
      {
        id: "publish",
        type: "tooltip",
        placement: "left",
        target: target("publish"),
        title: "left",
        description: "Publish shares the note with your team.",
        actions: [
          { label: "Back", action: "previous" },
          { label: "Next", action: "next" },
        ],
      },
      {
        id: "status",
        type: "tooltip",
        placement: "top-end",
        target: target("status"),
        title: "top-end",
        description: "Notes save as you type.",
        actions: [
          { label: "Back", action: "previous" },
          { label: "Done", action: "dismiss" },
        ],
      },
    ],
  })

  if (!editor) return null

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title>Q1 planning</Card.Title>
        <HStack>
          <Button size="sm" variant="outline" onClick={() => tour.start()}>
            Take the tour
          </Button>
          <Button size="sm" data-tour="publish">
            Publish
          </Button>
        </HStack>
      </Card.Header>
      <Card.Body gap="2">
        <RichTextEditor.Root editor={editor}>
          <RichTextEditor.Toolbar data-tour="toolbar">
            <RichTextEditor.ControlGroup>
              <Control.Bold />
              <Control.Italic />
              <Control.BulletList />
            </RichTextEditor.ControlGroup>
          </RichTextEditor.Toolbar>
          <RichTextEditor.Content />
        </RichTextEditor.Root>
        <Text data-tour="status" alignSelf="flex-end" color="fg.muted">
          Saved
        </Text>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}
