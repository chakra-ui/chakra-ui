import * as React from "react"
import { FormControl, FormHelperText, FormLabel } from "../form-control"
import {
  focus,
  testA11y,
  fireEvent,
  render,
  hooks,
  screen,
  waitFor,
} from "@chakra-ui/test-utils"
import {
  NumberDecrementStepper,
  NumberIncrementStepper,
  NumberInput,
  NumberInputField,
  NumberInputProps,
  NumberInputStepper,
  useNumberInput,
} from "."

function renderComponent(props: NumberInputProps = {}) {
  return render(
    <>
      <label htmlFor="input">Select number:</label>
      <NumberInput id="input" data-testid="root" {...props}>
        <NumberInputField data-testid="input" />
        <NumberInputStepper data-testid="group">
          <NumberIncrementStepper children="+" data-testid="up-btn" />
          <NumberDecrementStepper children="-" data-testid="down-btn" />
        </NumberInputStepper>
      </NumberInput>
    </>,
  )
}

/**
 * Get some inspiration here
 * https://github.com/palantir/blueprint/blob/3aa56473d253f5287e0960759bee367a9ff3e045/packages/core/test/controls/numericInputTests.tsx
 * https://github.com/deberoppa7/react-numeric-input/blob/master/src/index.test.js
 */

test("passes a11y test", async () => {
  const { container } = renderComponent()
  await testA11y(container)
})

test("should start with empty string", () => {
  const { result } = hooks.render(() => useNumberInput())
  expect(result.current.value).toBe("")
})

test("should increment on press increment button", async () => {
  const { getByTestId, user } = renderComponent()

  const upBtn = getByTestId("up-btn")
  const input = getByTestId("input")

  await user.click(upBtn)
  // since the input's value is empty, this will set it to `step`
  // which is `1` by default
  expect(input).toHaveValue("1")

  await user.click(upBtn)
  expect(input).toHaveValue("2")
})

test("should increase/decrease with keyboard", async () => {
  const { getByTestId, user } = renderComponent()

  const input = getByTestId("input")

  focus(input)

  await user.keyboard("[ArrowUp>3/]")
  expect(input).toHaveValue("3")

  await user.keyboard("[ArrowDown>3/]")
  expect(input).toHaveValue("0")

  await user.keyboard("[ArrowUp]")
  expect(input).toHaveValue("1")

  await user.keyboard("[Home]")
  expect(input).toHaveValue("-9007199254740991")

  await user.keyboard("[End]")
  expect(input).toHaveValue("9007199254740991")
})

test("should increase/decrease by 10*step on shift+Arrow", async () => {
  const { getByTestId, user } = renderComponent({ defaultValue: 0 })

  const input = getByTestId("input")

  focus(input)

  await user.keyboard("[ArrowUp]")
  expect(input).toHaveValue("1")
  await user.keyboard("[ShiftLeft>][ArrowUp][/ShiftLeft]")
  expect(input).toHaveValue("11")

  await user.keyboard("[ShiftLeft>][ArrowDown][/ShiftLeft]")
  expect(input).toHaveValue("1")
  await user.keyboard("[ArrowDown]")
  expect(input).toHaveValue("0")
})

test("should increase/decrease by 0.1*step on ctrl+Arrow", async () => {
  const { getByTestId, user } = renderComponent({
    defaultValue: 0,
    step: 0.1,
    precision: 2,
  })

  const input = getByTestId("input")

  await user.type(input, "[ArrowUp]")
  expect(input).toHaveValue("0.10")
  await user.keyboard("[ControlLeft>][ArrowUp][/ControlLeft]")
  expect(input).toHaveValue("0.11")

  await user.keyboard("[ControlLeft>][ArrowDown][/ControlLeft]")
  expect(input).toHaveValue("0.10")
  await user.keyboard("[ArrowDown]")
  expect(input).toHaveValue("0.00")
})

test("should behave properly with precision value", async () => {
  const { getByTestId, user } = renderComponent({
    defaultValue: 0,
    step: 0.65,
    precision: 2,
  })

  const input = getByTestId("input")
  const incBtn = getByTestId("up-btn")
  const decBtn = getByTestId("down-btn")

  expect(input).toHaveValue("0.00")
  await user.click(incBtn)
  expect(input).toHaveValue("0.65")
  await user.click(incBtn)
  expect(input).toHaveValue("1.30")
  await user.click(incBtn)
  expect(input).toHaveValue("1.95")
  await user.click(decBtn)
  expect(input).toHaveValue("1.30")

  // on blur, value is clamped using precision
  await user.type(input, "1234")
  await waitFor(() => expect(input).toHaveValue("1.301234"))
  fireEvent.blur(input)
  expect(input).toHaveValue("1.30")
})

test("should call onChange on value change", async () => {
  const onChange = vi.fn()
  const { getByTestId, user } = renderComponent({ onChange })

  const upBtn = getByTestId("up-btn")

  await user.click(upBtn)

  expect(onChange).toBeCalled()
  expect(onChange).toBeCalledWith("1", 1)
})

test("should constrain value onBlur", async () => {
  const { getByTestId, user } = renderComponent({ max: 30, precision: 2 })

  const input = getByTestId("input")

  await user.type(input, "34.55")

  // value is beyond max, so it should reset to `max`
  fireEvent.blur(input)
  expect(input).toHaveValue("30.00")
})

test("should focus input on spin", async () => {
  const { getByTestId, user } = renderComponent()

  const input = getByTestId("input")
  const upBtn = getByTestId("up-btn")

  await user.click(upBtn)
  expect(input).toHaveValue("1")

  // for some reason, .toHaveFocus assertion doesn't work
  // expect(tools.getByTestId("input")).toEqual(document.activeElement)
})

test("should derive values from surrounding FormControl", () => {
  const onFocus = vi.fn()
  const onBlur = vi.fn()

  render(
    <FormControl
      id="input"
      isRequired
      isInvalid
      isDisabled
      isReadOnly
      onFocus={onFocus}
      onBlur={onBlur}
    >
      <FormLabel>Number</FormLabel>
      <NumberInput data-testid="root">
        <NumberInputField data-testid="input" />
        <NumberInputStepper data-testid="group">
          <NumberIncrementStepper children="+" data-testid="up-btn" />
          <NumberDecrementStepper children="-" data-testid="down-btn" />
        </NumberInputStepper>
      </NumberInput>
      <FormHelperText>Select a number</FormHelperText>
    </FormControl>,
  )

  const input = screen.getByTestId("input")

  expect(input).toHaveAttribute("id", "input")
  expect(input).toHaveAttribute("aria-invalid", "true")
  expect(input).toHaveAttribute("aria-required", "true")
  expect(input).toHaveAttribute("aria-readonly", "true")
  expect(input).toHaveAttribute("aria-invalid", "true")
  expect(input).toHaveAttribute("aria-describedby")

  fireEvent.focus(input)
  expect(onFocus).toHaveBeenCalled()

  fireEvent.blur(input)
  expect(onBlur).toHaveBeenCalled()
})

test("should reset value if `e` is typed", async () => {
  const { getByTestId, user } = renderComponent({ max: 30, min: 1 })
  const input = getByTestId("input")
  await user.type(input, "e")
  // value is beyond max, so it should reset to `max`
  fireEvent.blur(input)
  expect(input).toHaveValue("")
})

describe("Issue: trailing decimal points and zeroes preservation onBlur", () => {
  test.each([
    ["12.50", "12.50", 12.5],
    ["10.00", "10.00", 10],
    ["0.50", "0.50", 0.5],
    ["15.05", "15.05", 15.05],
    ["12.0", "12.0", 12],
    ["1.0", "1.0", 1],
    ["1.00", "1.00", 1],
    ["10.50", "10.50", 10.5],
    ["123.4500", "123.4500", 123.45],
    ["0.00", "0.00", 0],
    ["100.000", "100.000", 100],
  ])(
    "should preserve trailing zeroes on blur for %s",
    async (typed, expectedString) => {
      const { getByTestId, user } = renderComponent()
      const input = getByTestId("input")

      await user.type(input, typed)
      fireEvent.blur(input)
      expect(input).toHaveValue(expectedString)
    },
  )

  test.each([
    ["12.", "12."],
    ["1.", "1."],
    ["0.", "0."],
  ])(
    "should preserve trailing decimal point on blur for %s",
    async (typed, expectedString) => {
      const { getByTestId, user } = renderComponent()
      const input = getByTestId("input")

      await user.type(input, typed)
      fireEvent.blur(input)
      expect(input).toHaveValue(expectedString)
    },
  )

  test.each([
    ["-0.", "-0."],
    ["-1.0", "-1.0"],
    ["-10.50", "-10.50"],
  ])(
    "should preserve negative decimal values on blur for %s",
    async (typed, expectedString) => {
      const { getByTestId, user } = renderComponent()
      const input = getByTestId("input")

      await user.type(input, typed)
      fireEvent.blur(input)
      expect(input).toHaveValue(expectedString)
    },
  )

  test("should preserve intermediate decimal input when typing character by character", async () => {
    const { getByTestId, user } = renderComponent()
    const input = getByTestId("input")

    await user.type(input, "1")
    expect(input).toHaveValue("1")

    await user.type(input, ".")
    expect(input).toHaveValue("1.")

    fireEvent.blur(input)
    expect(input).toHaveValue("1.")

    focus(input)
    await user.type(input, "5")
    expect(input).toHaveValue("1.5")

    fireEvent.blur(input)
    expect(input).toHaveValue("1.5")
  })

  test("should preserve empty input on blur", async () => {
    const { getByTestId, user } = renderComponent({ defaultValue: 10 })
    const input = getByTestId("input")

    await user.clear(input)
    expect(input).toHaveValue("")
    fireEvent.blur(input)
    expect(input).toHaveValue("")
  })

  test("should enforce explicit precision prop on blur", async () => {
    const { getByTestId, user } = renderComponent({ precision: 2 })
    const input = getByTestId("input")

    await user.type(input, "1")
    fireEvent.blur(input)
    expect(input).toHaveValue("1.00")

    await user.clear(input)
    await user.type(input, "1.")
    fireEvent.blur(input)
    expect(input).toHaveValue("1.00")

    await user.clear(input)
    await user.type(input, "1.5")
    fireEvent.blur(input)
    expect(input).toHaveValue("1.50")
  })

  test("should enforce precision 0 on blur", async () => {
    const { getByTestId, user } = renderComponent({ precision: 0 })
    const input = getByTestId("input")

    await user.type(input, "1.5")
    fireEvent.blur(input)
    expect(input).toHaveValue("2")
  })

  test("should clamp out-of-range values on blur when min/max are set", async () => {
    const { getByTestId, user } = renderComponent({ min: 5, max: 30 })
    const input = getByTestId("input")

    await user.type(input, "2.50")
    fireEvent.blur(input)
    expect(input).toHaveValue("5")

    await user.clear(input)
    await user.type(input, "35.00")
    fireEvent.blur(input)
    expect(input).toHaveValue("30")

    await user.clear(input)
    await user.type(input, "15.50")
    fireEvent.blur(input)
    expect(input).toHaveValue("15.50")
  })

  test("controlled NumberInput preserves trailing decimal and zeroes without reset", async () => {
    function ControlledInput() {
      const [val, setVal] = React.useState("")
      return (
        <NumberInput value={val} onChange={(str) => setVal(str)}>
          <NumberInputField data-testid="input" />
        </NumberInput>
      )
    }

    const { getByTestId, user } = render(<ControlledInput />)
    const input = getByTestId("input")

    await user.type(input, "1.00")
    expect(input).toHaveValue("1.00")
    fireEvent.blur(input)
    expect(input).toHaveValue("1.00")
  })

  test("stepper and keyboard increment works on decimal inputs with trailing zeroes", async () => {
    const { getByTestId, user } = renderComponent()
    const input = getByTestId("input")
    const incBtn = getByTestId("up-btn")
    const decBtn = getByTestId("down-btn")

    await user.type(input, "1.00")
    fireEvent.blur(input)
    expect(input).toHaveValue("1.00")

    await user.click(incBtn)
    expect(input).toHaveValue("2.00")

    await user.click(decBtn)
    expect(input).toHaveValue("1.00")
  })

  test("useNumberInput hook preserves value and calculates correct valueAsNumber", () => {
    const { result } = hooks.render(() =>
      useNumberInput({ defaultValue: "10.50" }),
    )
    expect(result.current.value).toBe("10.50")
    expect(result.current.valueAsNumber).toBe(10.5)

    hooks.act(() => {
      const inputProps = result.current.getInputProps()
      inputProps.onChange?.({
        currentTarget: { value: "1.00" },
        nativeEvent: {},
      } as any)
    })

    expect(result.current.value).toBe("1.00")
    expect(result.current.valueAsNumber).toBe(1)

    hooks.act(() => {
      const inputProps = result.current.getInputProps()
      inputProps.onBlur?.({} as any)
    })

    expect(result.current.value).toBe("1.00")
    expect(result.current.valueAsNumber).toBe(1)
  })

  test("should preserve trailing zeroes across repeated focus and blur", async () => {
    const { getByTestId, user } = renderComponent()
    const input = getByTestId("input")

    await user.type(input, "12.50")
    fireEvent.blur(input)
    expect(input).toHaveValue("12.50")

    focus(input)
    fireEvent.blur(input)
    expect(input).toHaveValue("12.50")
  })

  test("controlled NumberInput handles external updates with trailing zeroes", async () => {
    function ControlledInput() {
      const [val, setVal] = React.useState("10.00")
      return (
        <div>
          <button data-testid="change-btn" onClick={() => setVal("25.50")}>
            Update
          </button>
          <NumberInput value={val} onChange={(str) => setVal(str)}>
            <NumberInputField data-testid="input" />
          </NumberInput>
        </div>
      )
    }

    const { getByTestId, user } = render(<ControlledInput />)
    const input = getByTestId("input")
    const button = getByTestId("change-btn")

    expect(input).toHaveValue("10.00")
    fireEvent.blur(input)
    expect(input).toHaveValue("10.00")

    await user.click(button)
    expect(input).toHaveValue("25.50")
    fireEvent.blur(input)
    expect(input).toHaveValue("25.50")
  })
})
