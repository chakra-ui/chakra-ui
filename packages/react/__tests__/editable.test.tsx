import { Editable, type EditableRootProps } from "@chakra-ui/react"
import { screen, waitFor } from "@testing-library/react"
import { useState } from "react"
import { render } from "./core/render"

const onCommit = vi.fn()

const Demo = (props: Partial<EditableRootProps>) => {
  const [value, setValue] = useState("Chakra")
  return (
    <>
      <Editable.Root
        getValueText={() => value}
        onCommit={(details) => {
          onCommit(details.text)
          setValue(details.text)
        }}
        {...props}
      >
        <Editable.Label>Name</Editable.Label>
        <Editable.Preview>{value}</Editable.Preview>
        <Editable.Input />
        <Editable.Control>
          <Editable.EditTrigger>Edit</Editable.EditTrigger>
          <Editable.SubmitTrigger>Save</Editable.SubmitTrigger>
          <Editable.CancelTrigger>Cancel</Editable.CancelTrigger>
        </Editable.Control>
      </Editable.Root>
      <button type="button">Outside</button>
    </>
  )
}

const startEditing = async (user: ReturnType<typeof render>["user"]) => {
  await user.click(screen.getByText("Edit"))
  const input = screen.getByRole("textbox", { name: "Name" })
  await waitFor(() => expect(input).toBeVisible())
  await user.clear(input)
  await user.type(input, "Ark")
}

describe("Editable", () => {
  beforeEach(() => onCommit.mockClear())

  test("the cancel trigger discards the text", async () => {
    const { user } = render(<Demo />)
    await startEditing(user)
    await user.click(screen.getByText("Cancel"))
    await waitFor(() => expect(screen.getByText("Chakra")).toBeVisible())
    expect(onCommit).not.toHaveBeenCalled()
  })

  test("the submit trigger commits the text once", async () => {
    const { user } = render(<Demo />)
    await startEditing(user)
    await user.click(screen.getByText("Save"))
    await waitFor(() => expect(screen.getByText("Ark")).toBeVisible())
    expect(onCommit.mock.calls).toEqual([["Ark"]])
  })

  test("pressing outside commits the text", async () => {
    const { user } = render(<Demo />)
    await startEditing(user)
    await user.click(screen.getByText("Outside"))
    await waitFor(() => expect(onCommit.mock.calls).toEqual([["Ark"]]))
  })

  test("another editable's trigger counts as outside", async () => {
    const { user } = render(
      <>
        <Demo />
        <Editable.Root getValueText={() => ""}>
          <Editable.Input aria-label="Other" />
          <Editable.EditTrigger>Edit other</Editable.EditTrigger>
        </Editable.Root>
      </>,
    )
    await startEditing(user)
    await user.click(screen.getByText("Edit other"))
    await waitFor(() => expect(onCommit.mock.calls).toEqual([["Ark"]]))
  })

  test("triggers follow the editing and disabled states", async () => {
    const { user, unmount } = render(<Demo />)
    expect(screen.getByText("Edit")).toBeVisible()
    expect(screen.getByText("Save")).not.toBeVisible()
    await user.click(screen.getByText("Edit"))
    await waitFor(() => expect(screen.getByText("Edit")).not.toBeVisible())
    expect(screen.getByText("Cancel")).toBeVisible()
    unmount()

    render(<Demo disabled />)
    expect(screen.getByText("Edit")).toBeDisabled()
  })
})
