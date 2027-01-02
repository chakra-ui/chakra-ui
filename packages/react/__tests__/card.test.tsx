import { Box, Card, useCardClassNames } from "@chakra-ui/react"
import { render, screen } from "@testing-library/react"

const Custom = () => <div className={useCardClassNames().body}>Custom</div>

describe("Card", () => {
  test("passes its variants to every part without a provider", () => {
    render(
      <Card.Root size="sm" variant="elevated">
        <Card.Title>Title</Card.Title>
        <Custom />
      </Card.Root>,
    )
    expect(screen.getByRole("heading", { level: 3 })).toHaveClass(
      "card__title--size_sm",
      "card__title--variant_elevated",
    )
    expect(screen.getByText("Custom")).toHaveClass("card__body--size_sm")
  })

  test("renders parts as another element", () => {
    render(
      <Card.Root asChild>
        <section aria-label="Plan">
          <Card.Title as="h2">Title</Card.Title>
        </section>
      </Card.Root>,
    )
    expect(screen.getByRole("region")).toHaveClass("card__root")
    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument()
  })
})

describe("Box", () => {
  test.each([
    [
      "asChild",
      () => (
        <Box p="4" asChild>
          <nav />
        </Box>
      ),
    ],
    ["render", () => <Box p="4" render={<nav />} />],
    ["as", () => <Box p="4" as="nav" />],
  ])("renders as another element with %s", (_, Example) => {
    render(<Example />)
    expect(screen.getByRole("navigation")).toHaveClass("p_4")
  })
})
