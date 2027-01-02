import {
  Button,
  ButtonGroup,
  ButtonPropsProvider,
  IconButton,
} from "@chakra-ui/react"
import { render, screen } from "@testing-library/react"
import { createRef } from "react"
import { render as renderWithProvider } from "./core/render"

describe("Button", () => {
  test("renders without a provider", () => {
    render(<Button size="sm">Save</Button>)
    const button = screen.getByRole("button")
    expect(button).toHaveClass("button--size_sm", "button--variant_solid")
    expect(button).toHaveAttribute("type", "button")
  })

  test("disables itself and keeps its label while loading", () => {
    render(<Button loading>Save</Button>)
    const button = screen.getByRole("button")
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute("data-loading")
    expect(button).toHaveTextContent("Save")
    expect(button.querySelector(".spinner")).toBeInTheDocument()
  })

  test("renders a custom spinner after the loading text", () => {
    render(
      <Button
        loading
        loadingText="Saving"
        spinner={<i>spin</i>}
        spinnerPlacement="end"
      >
        Save
      </Button>,
    )
    expect(screen.getByRole("button")).toHaveTextContent("Savingspin")
  })

  test.each([
    [
      "asChild",
      () => (
        <Button asChild>
          <a href="/docs">Docs</a>
        </Button>
      ),
    ],
    ["render", () => <Button render={<a href="/docs" />}>Docs</Button>],
  ])("renders as another element with %s", (_, Example) => {
    render(<Example />)
    const link = screen.getByRole("link", { name: "Docs" })
    expect(link).toHaveAttribute("href", "/docs")
    expect(link).toHaveClass("button")
  })

  test("drops the recipe but keeps style props when unstyled", () => {
    render(
      <Button unstyled px="2">
        Save
      </Button>,
    )
    expect(screen.getByRole("button").className).toBe("px_2")
  })

  test("forwards the ref, className and css", () => {
    const ref = createRef<HTMLButtonElement>()
    render(<Button ref={ref} className="mine" css={{ color: "red.500" }} />)
    expect(ref.current).toHaveClass("button", "mine", "color_red.500")
  })

  test("reads shared props, and its own props win", () => {
    render(
      <ButtonPropsProvider value={{ size: "lg", loading: true }}>
        <Button>One</Button>
        <Button size="xs" loading={false}>
          Two
        </Button>
      </ButtonPropsProvider>,
    )
    const [one, two] = screen.getAllByRole("button")
    expect(one).toHaveClass("button--size_lg")
    expect(one).toBeDisabled()
    expect(two).toHaveClass("button--size_xs")
    expect(two).toBeEnabled()
  })

  test("ButtonGroup passes variants to its buttons", () => {
    renderWithProvider(
      <ButtonGroup size="xs" variant="outline">
        <IconButton aria-label="Search" />
      </ButtonGroup>,
    )
    expect(screen.getByRole("button")).toHaveClass(
      "button--size_xs",
      "button--variant_outline",
    )
  })
})
