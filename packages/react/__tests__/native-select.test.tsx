import { Field, NativeSelect } from "@chakra-ui/react"
import { render } from "./core/render"

describe("NativeSelect", () => {
  it("disables the field when Root is disabled", () => {
    const { getByRole } = render(
      <NativeSelect.Root disabled>
        <NativeSelect.Field>
          <option value="a">A</option>
        </NativeSelect.Field>
      </NativeSelect.Root>,
    )
    expect(getByRole("combobox")).toBeDisabled()
  })

  it("disables the field when Root is disabled inside a Field", () => {
    const { getByRole } = render(
      <Field.Root>
        <NativeSelect.Root disabled>
          <NativeSelect.Field>
            <option value="a">A</option>
          </NativeSelect.Field>
        </NativeSelect.Root>
      </Field.Root>,
    )
    expect(getByRole("combobox")).toBeDisabled()
  })

  it("marks the field invalid when Root is invalid inside a Field", () => {
    const { getByRole } = render(
      <Field.Root>
        <NativeSelect.Root invalid>
          <NativeSelect.Field>
            <option value="a">A</option>
          </NativeSelect.Field>
        </NativeSelect.Root>
      </Field.Root>,
    )
    expect(getByRole("combobox")).toHaveAttribute("data-invalid")
  })

  it("disables the field when the Field is disabled", () => {
    const { getByRole } = render(
      <Field.Root disabled>
        <NativeSelect.Root>
          <NativeSelect.Field>
            <option value="a">A</option>
          </NativeSelect.Field>
        </NativeSelect.Root>
      </Field.Root>,
    )
    expect(getByRole("combobox")).toBeDisabled()
  })

  it("lets Root disabled={false} override a disabled Field", () => {
    const { getByRole } = render(
      <Field.Root disabled>
        <NativeSelect.Root disabled={false}>
          <NativeSelect.Field>
            <option value="a">A</option>
          </NativeSelect.Field>
        </NativeSelect.Root>
      </Field.Root>,
    )
    expect(getByRole("combobox")).not.toBeDisabled()
  })
})
