import { css } from "@chakra-ui/react/css"
import { chakra } from "@chakra-ui/react/jsx"
import { button } from "@chakra-ui/react/recipes"
import { token } from "@chakra-ui/react/tokens"
import { render, screen } from "@testing-library/react"

describe("panda output", () => {
  test("resolves every entry point components import from", () => {
    expect(button({ size: "sm" })).toBe(
      "button button--size_sm button--variant_solid",
    )
    expect(css({ p: "4" })).toBe("p_4")
    expect(token("spacing.4")).toBe("1rem")
  })

  test("renders the factory without a provider", () => {
    render(<chakra.div p="4">Box</chakra.div>)
    expect(screen.getByText("Box")).toHaveClass("p_4")
  })
})
