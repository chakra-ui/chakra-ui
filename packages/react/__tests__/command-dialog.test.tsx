import { Command, useCommandCollection } from "@chakra-ui/react"
import { screen, waitFor } from "@testing-library/react"
import { render } from "./core/render"

const Demo = (props: Partial<Command.DialogProps>) => {
  const command = useCommandCollection({
    initialItems: [{ label: "Calendar", value: "calendar" }],
  })
  return (
    <>
      <button type="button">Outside</button>
      <Command.Provider value={command}>
        <Command.Dialog defaultOpen modal={false} {...props}>
          <Command.DialogContent>
            <Command.Root>
              <Command.Input />
            </Command.Root>
          </Command.DialogContent>
        </Command.Dialog>
      </Command.Provider>
    </>
  )
}

const pressOutside = async (user: ReturnType<typeof render>["user"]) => {
  await screen.findByRole("dialog")
  await new Promise((resolve) => setTimeout(resolve, 50))
  await user.click(screen.getByText("Outside"))
  await new Promise((resolve) => setTimeout(resolve, 50))
}

describe("Command.Dialog", () => {
  test("a non-modal dialog stays open when pressing outside", async () => {
    const { user } = render(<Demo />)
    await pressOutside(user)
    expect(screen.getByRole("dialog")).toBeInTheDocument()
  })

  test("dismissable overrides the non-modal default", async () => {
    const { user } = render(<Demo dismissable />)
    await pressOutside(user)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    )
  })
})
