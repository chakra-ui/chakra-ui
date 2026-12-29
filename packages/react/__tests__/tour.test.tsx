import {
  Portal,
  Tour,
  type TourStep,
  type UseTourProps,
  useTour,
} from "@chakra-ui/react"
import { act, screen, waitFor } from "@testing-library/react"
import { tourSlotRecipe } from "../src/theme/recipes/tour"
import { render } from "./core/render"

// floating-ui constructs ResizeObserver with `new`
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver = ResizeObserverStub as any

const steps: TourStep[] = [
  {
    id: "welcome",
    type: "dialog",
    title: "Welcome",
    description: "Start here",
    actions: [
      { label: "Skip", action: "skip" },
      { label: "Next", action: "next" },
    ],
  },
  {
    id: "middle",
    type: "dialog",
    title: "Middle",
    description: "Keep going",
    actions: [
      { label: "Back", action: "prev" },
      { label: "Jump to end", action: ({ goto }) => goto("end") },
      { label: "Next", action: "next" },
    ],
  },
  {
    id: "end",
    type: "dialog",
    title: "End",
    description: "All done",
    actions: [{ label: "Done", action: "dismiss" }],
  },
]

let api: ReturnType<typeof useTour>

const Demo = (props: Partial<UseTourProps>) => {
  const tour = useTour({ steps, ...props })
  api = tour
  return (
    <Tour.Root tour={tour}>
      <Portal>
        <Tour.Backdrop />
        <Tour.Spotlight />
        <Tour.Positioner>
          <Tour.Content>
            <Tour.CloseTrigger>Close</Tour.CloseTrigger>
            <Tour.Title />
            <Tour.Description />
            <Tour.ProgressText />
            <Tour.Actions>
              {(actions) =>
                actions.map((action) => (
                  <Tour.ActionTrigger key={action.label} action={action}>
                    {action.label}
                  </Tour.ActionTrigger>
                ))
              }
            </Tour.Actions>
          </Tour.Content>
        </Tour.Positioner>
      </Portal>
    </Tour.Root>
  )
}

const start = async (stepId?: string) => {
  act(() => api.start(stepId))
  await screen.findByRole("dialog")
}

describe("Tour", () => {
  test("shows nothing until the tour starts", () => {
    render(<Demo />)
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  test("renders the first step as a labelled dialog", async () => {
    render(<Demo />)
    await start()
    const dialog = screen.getByRole("dialog")
    expect(dialog).toHaveAccessibleName("Welcome")
    expect(dialog).toHaveAccessibleDescription("Start here")
    expect(screen.getByText("1 of 3")).toBeInTheDocument()
  })

  test("moves between steps with the step actions", async () => {
    const onStepChange = vi.fn()
    const { user } = render(<Demo onStepChange={onStepChange} />)
    await start()

    await user.click(screen.getByRole("button", { name: "Next" }))
    expect(await screen.findByText("Middle")).toBeInTheDocument()
    expect(screen.getByText("2 of 3")).toBeInTheDocument()
    expect(onStepChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ stepId: "middle", stepIndex: 1 }),
    )

    await user.click(screen.getByRole("button", { name: "Back" }))
    expect(await screen.findByText("Welcome")).toBeInTheDocument()
  })

  test("runs a custom action with goto", async () => {
    const { user } = render(<Demo />)
    await start("middle")
    await user.click(screen.getByRole("button", { name: "Jump to end" }))
    expect(await screen.findByText("End")).toBeInTheDocument()
  })

  test("starts at the given step", async () => {
    render(<Demo />)
    await start("end")
    expect(screen.getByRole("dialog")).toHaveAccessibleName("End")
  })

  test("reports how the tour ended", async () => {
    const onStatusChange = vi.fn()
    const { user } = render(<Demo onStatusChange={onStatusChange} />)
    await start()

    await user.click(screen.getByRole("button", { name: "Skip" }))
    await waitFor(() =>
      expect(onStatusChange).toHaveBeenLastCalledWith(
        expect.objectContaining({ status: "skipped" }),
      ),
    )
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    )
  })

  test("closes on Escape", async () => {
    const { user } = render(<Demo />)
    await start()
    await user.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    )
  })

  test("keeps the tour open on Escape when closeOnEscape is false", async () => {
    const { user } = render(<Demo closeOnEscape={false} />)
    await start()
    await user.keyboard("{Escape}")
    expect(screen.getByRole("dialog")).toBeInTheDocument()
  })

  test("uses translations for the progress text and close label", async () => {
    render(
      <Demo
        translations={{
          progressText: ({ current, total }) => `Step ${current + 1}/${total}`,
          close: "End tour",
        }}
      />,
    )
    await start()
    expect(screen.getByText("Step 1/3")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "End tour" })).toBeInTheDocument()
  })

  test("sits on the modal layer so popups from a step render above it", () => {
    const base = tourSlotRecipe.base as Record<string, any>
    for (const slot of ["positioner", "backdrop", "spotlight"]) {
      expect(base[slot]["--tour-z-index"]).toBe("zIndex.modal")
    }
  })
})
