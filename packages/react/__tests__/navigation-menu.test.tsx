import { NavigationMenu } from "@chakra-ui/react"
import { act, screen, waitFor } from "@testing-library/react"
import { navigationMenuSlotRecipe } from "../src/theme/recipes/navigation-menu"
import { render } from "./core/render"

class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver = ResizeObserverStub as any

const Demo = (props: NavigationMenu.RootProps & { viewport?: boolean }) => {
  const { viewport = true, ...rest } = props
  return (
    <NavigationMenu.Root {...rest}>
      <NavigationMenu.List>
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#analytics">
              Analytics
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#reports">Reports</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="resources">
          <NavigationMenu.Trigger>Resources</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#docs">Docs</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="pricing">
          <NavigationMenu.Link href="#pricing" current>
            Pricing
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      {viewport && (
        <NavigationMenu.ViewportPositioner>
          <NavigationMenu.Viewport />
        </NavigationMenu.ViewportPositioner>
      )}
    </NavigationMenu.Root>
  )
}

const trigger = (name: string) => screen.getByRole("button", { name })
const isOpen = (name: string) =>
  trigger(name).getAttribute("aria-expanded") === "true"

describe("NavigationMenu", () => {
  test("renders a nav with closed triggers", () => {
    render(<Demo />)
    expect(screen.getByRole("navigation")).toBeInTheDocument()
    expect(isOpen("Products")).toBe(false)
    expect(isOpen("Resources")).toBe(false)
  })

  test("opens content on click and closes it on a second click", async () => {
    const { user } = render(<Demo disableHoverTrigger />)
    await user.click(trigger("Products"))
    await waitFor(() => expect(isOpen("Products")).toBe(true))
    await waitFor(() => expect(screen.getByText("Analytics")).toBeVisible())

    await user.click(trigger("Products"))
    await waitFor(() => expect(isOpen("Products")).toBe(false))
  })

  test("opens content on hover after the open delay", async () => {
    const { user } = render(<Demo openDelay={0} />)
    await user.hover(trigger("Resources"))
    await waitFor(() => expect(isOpen("Resources")).toBe(true))
  })

  test("does not open on hover with disableHoverTrigger", async () => {
    const { user } = render(<Demo openDelay={0} disableHoverTrigger />)
    await user.hover(trigger("Resources"))
    await new Promise((r) => setTimeout(r, 50))
    expect(isOpen("Resources")).toBe(false)
  })

  test("switches between items", async () => {
    const onValueChange = vi.fn()
    const { user } = render(<Demo onValueChange={onValueChange} />)
    await user.click(trigger("Products"))
    await user.click(trigger("Resources"))
    await waitFor(() => expect(isOpen("Resources")).toBe(true))
    expect(isOpen("Products")).toBe(false)
    expect(onValueChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ value: "resources" }),
    )
  })

  test("closes on Escape and keeps focus on the trigger", async () => {
    const { user } = render(<Demo />)
    await user.click(trigger("Products"))
    await waitFor(() => expect(isOpen("Products")).toBe(true))
    await user.keyboard("{Escape}")
    await waitFor(() => expect(isOpen("Products")).toBe(false))
    expect(trigger("Products")).toHaveFocus()
  })

  test("renders content into the viewport when there is one", async () => {
    const { user } = render(<Demo />)
    await user.click(trigger("Products"))
    const link = await screen.findByText("Analytics")
    expect(link.closest("[data-navigation-menu-viewport]")).not.toBeNull()
  })

  test("renders content in place without a viewport", async () => {
    const { user } = render(<Demo viewport={false} />)
    await user.click(trigger("Products"))
    const link = await screen.findByText("Analytics")
    expect(link.closest("[data-navigation-menu-viewport]")).toBeNull()
  })

  test("opens the default item and closes it on Escape", async () => {
    const { user } = render(<Demo defaultValue="products" />)
    await waitFor(() => expect(isOpen("Products")).toBe(true))
    await waitFor(() => expect(screen.getByText("Analytics")).toBeVisible())

    await user.keyboard("{Escape}")
    await waitFor(() => expect(isOpen("Products")).toBe(false))
  })

  test("closes the default item on an outside click", async () => {
    const { user } = render(
      <>
        <button type="button">Outside</button>
        <Demo defaultValue="products" />
      </>,
    )
    await waitFor(() => expect(isOpen("Products")).toBe(true))

    await user.click(screen.getByRole("button", { name: "Outside" }))
    await waitFor(() => expect(isOpen("Products")).toBe(false))
  })

  test("follows a controlled value", async () => {
    const { rerender } = render(<Demo value="" />)
    expect(isOpen("Products")).toBe(false)
    act(() => rerender(<Demo value="resources" />))
    await waitFor(() => expect(isOpen("Resources")).toBe(true))
  })

  test("marks the current link for assistive technology", () => {
    render(<Demo />)
    const link = screen.getByRole("link", { name: "Pricing" })
    expect(link).toHaveAttribute("aria-current", "page")
    expect(link).toHaveAttribute("data-current")
  })

  test("sets the orientation on the list", () => {
    render(<Demo orientation="vertical" />)
    expect(
      screen
        .getByRole("navigation")
        .querySelector("[data-navigation-menu-list]"),
    ).toHaveAttribute("data-orientation", "vertical")
  })

  test("keeps the viewport at its measured size inside the positioner", () => {
    const base = navigationMenuSlotRecipe.base as Record<string, any>
    expect(base.viewport.width).toBe("var(--viewport-width)")
    expect(base.indicator.left).toBe("0")
  })

  test("trigger indicator follows its own item's open state", async () => {
    const { user } = render(
      <NavigationMenu.Root disableHoverTrigger>
        <NavigationMenu.List>
          <NavigationMenu.Item value="products">
            <NavigationMenu.Trigger>
              Products <NavigationMenu.TriggerIndicator data-testid="a" />
            </NavigationMenu.Trigger>
            <NavigationMenu.Content>Analytics</NavigationMenu.Content>
          </NavigationMenu.Item>
          <NavigationMenu.Item value="resources">
            <NavigationMenu.Trigger>
              Resources <NavigationMenu.TriggerIndicator data-testid="b" />
            </NavigationMenu.Trigger>
            <NavigationMenu.Content>Docs</NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>,
    )
    expect(screen.getByTestId("a")).toHaveAttribute("data-state", "closed")
    expect(screen.getByTestId("a")).toHaveAttribute(
      "data-orientation",
      "horizontal",
    )

    await user.click(trigger("Products"))
    await waitFor(() =>
      expect(screen.getByTestId("a")).toHaveAttribute("data-state", "open"),
    )
    expect(screen.getByTestId("b")).toHaveAttribute("data-state", "closed")
  })

  test("trigger indicator takes the root orientation", () => {
    render(
      <NavigationMenu.Root orientation="vertical">
        <NavigationMenu.List>
          <NavigationMenu.Item value="products">
            <NavigationMenu.Trigger>
              Products <NavigationMenu.TriggerIndicator data-testid="a" />
            </NavigationMenu.Trigger>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>,
    )
    expect(screen.getByTestId("a")).toHaveAttribute(
      "data-orientation",
      "vertical",
    )
  })

  test("marks content inside the viewport", async () => {
    const { user, unmount } = render(<Demo disableHoverTrigger />)
    await user.click(trigger("Products"))
    const inViewport = (await screen.findByText("Analytics")).closest(
      "[data-navigation-menu-content]",
    )
    expect(inViewport).toHaveAttribute("data-viewport")
    unmount()

    const { user: user2 } = render(
      <Demo disableHoverTrigger viewport={false} />,
    )
    await user2.click(trigger("Products"))
    const standalone = (await screen.findByText("Analytics")).closest(
      "[data-navigation-menu-content]",
    )
    expect(standalone).not.toHaveAttribute("data-viewport")
  })
})
