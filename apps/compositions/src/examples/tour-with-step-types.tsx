"use client"

import {
  Box,
  Button,
  Card,
  FileUpload,
  Icon,
  isDismissedFromInside,
  useTour,
  waitForElement,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef } from "react"
import { LuUpload } from "react-icons/lu"

export const TourWithStepTypes = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (selector: string) => () =>
    ref.current?.querySelector<HTMLElement>(selector) ?? null

  const tour = useTour({
    dismissable: isDismissedFromInside,
    steps: [
      {
        id: "welcome",
        type: "dialog",
        title: "Welcome to your drive",
        description: "Everything your team shares lives here.",
        actions: [{ label: "Next", action: "next" }],
      },
      {
        id: "upload",
        type: "tooltip",
        target: target("[data-file-upload-dropzone]"),
        title: "Upload your first file",
        description: "Press Got it, then drop or pick any file.",
        actions: [{ label: "Got it", action: "next" }],
      },
      {
        id: "wait",
        type: "wait",
        title: "",
        description: "",
        effect({ next }) {
          const [promise, cancel] = waitForElement(
            target("[data-file-upload-item]"),
            {
              timeout: Infinity,
            },
          )
          promise.then(next, () => {})
          return cancel
        },
      },
      {
        id: "tip",
        type: "floating",
        title: "Nice, it's uploaded",
        description: "Share it from the menu next to the file.",
        actions: [{ label: "Done", action: "dismiss" }],
      },
    ],
  })

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title>Shared drive</Card.Title>
        <Button size="sm" variant="outline" onClick={() => tour.start()}>
          Take the tour
        </Button>
      </Card.Header>
      <Card.Body>
        <FileUpload.Root alignItems="stretch" multiple maxFiles={5}>
          <FileUpload.HiddenInput />
          <FileUpload.Dropzone>
            <Icon size="md" color="fg.muted">
              <LuUpload />
            </Icon>
            <FileUpload.DropzoneContent>
              <Box>Drag and drop files here</Box>
              <Box color="fg.muted">or click to browse</Box>
            </FileUpload.DropzoneContent>
          </FileUpload.Dropzone>
          <FileUpload.List />
        </FileUpload.Root>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}
