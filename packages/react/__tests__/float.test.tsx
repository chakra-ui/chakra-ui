import { Float } from "@chakra-ui/react"
import { render } from "./core/render"

describe("Float", () => {
  it("keeps its base positioning styles when a css prop is passed", () => {
    const { getByTestId } = render(
      <Float data-testid="float" css={{ color: "red" }} />,
    )
    expect(getByTestId("float")).toHaveStyle({ position: "absolute" })
  })

  it.each([
    ["top-start", "-50% -50%", "50% -50%"],
    ["middle-end", "50% -50%", "-50% -50%"],
    ["bottom-end", "50% 50%", "-50% 50%"],
    ["top-center", "-50% -50%", "-50% -50%"],
  ] as const)("mirrors the %s shift in rtl", (placement, ltr, rtl) => {
    const { getByTestId } = render(
      <>
        <Float data-testid="ltr" placement={placement} />
        <div dir="rtl">
          <Float data-testid="rtl" placement={placement} />
        </div>
      </>,
    )
    expect(getComputedStyle(getByTestId("ltr")).translate).toBe(ltr)
    expect(getComputedStyle(getByTestId("rtl")).translate).toBe(rtl)
  })
})
