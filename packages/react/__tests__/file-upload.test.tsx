import { FileUpload } from "@chakra-ui/react"
import { act, fireEvent } from "@testing-library/react"
import { vi } from "vitest"
import { render } from "./core/render"

const createFile = (name: string, content: string) =>
  new File([content], name, { type: "image/png" })

describe("FileUpload.List", () => {
  beforeAll(() => {
    URL.createObjectURL = () => "blob:preview"
    URL.revokeObjectURL = () => {}
  })

  it("removes the right row when two files share a name", async () => {
    const { container } = render(
      <FileUpload.Root maxFiles={3}>
        <FileUpload.HiddenInput />
        <FileUpload.List showSize clearable />
      </FileUpload.Root>,
    )
    const rows = () =>
      Array.from(container.querySelectorAll("li"), (row) => row.textContent)
    const files = [
      createFile("image.png", "a"),
      createFile("other.png", "bbb"),
      createFile("image.png", "cc"),
    ]

    await act(async () => {
      fireEvent.input(container.querySelector("input")!, { target: { files } })
    })
    expect(rows()).toHaveLength(3)

    await act(async () => {
      fireEvent.click(container.querySelector("li button")!)
    })
    expect(rows()).toEqual(["other.png3 byte", "image.png2 byte"])
  })
})

describe("FileUpload.Items", () => {
  beforeAll(() => {
    URL.createObjectURL = () => "blob:preview"
    URL.revokeObjectURL = () => {}
  })

  it("keys files passed in the files prop by their last modified time", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {})
    const files = [1, 2].map(
      (lastModified) =>
        new File(["a"], "image.png", { type: "image/png", lastModified }),
    )

    const { container } = render(
      <FileUpload.Root maxFiles={2}>
        <FileUpload.ItemGroup>
          <FileUpload.Items files={files} />
        </FileUpload.ItemGroup>
      </FileUpload.Root>,
    )

    expect(container.querySelectorAll("li")).toHaveLength(2)
    expect(error).not.toHaveBeenCalled()
    error.mockRestore()
  })
})
