import { act, renderHook } from "@testing-library/react"
import { useCommandCollection } from "../src/components/command/use-command-collection"

const initialItems = [
  { label: "Change status...", value: "status" },
  { label: "Done", value: "status:done", parent: "status" },
  { label: "Settings", value: "settings" },
]

describe("useCommandCollection", () => {
  test("should call onPageChange when a page opens", () => {
    const onPageChange = vi.fn()
    const { result } = renderHook(() =>
      useCommandCollection({ initialItems, onPageChange }),
    )

    act(() => result.current.setPage("status"))

    expect(result.current.page?.value).toBe("status")
    expect(onPageChange).toHaveBeenLastCalledWith(initialItems[0])
  })

  test("should call onPageChange when reset returns to the top level", () => {
    const onPageChange = vi.fn()
    const { result } = renderHook(() =>
      useCommandCollection({ initialItems, onPageChange }),
    )

    act(() => result.current.setPage("status"))
    onPageChange.mockClear()

    act(() => result.current.reset())

    expect(result.current.page).toBeNull()
    expect(onPageChange).toHaveBeenCalledTimes(1)
    expect(onPageChange).toHaveBeenLastCalledWith(null)
  })

  test("should call onPageChange when reset opens a page", () => {
    const onPageChange = vi.fn()
    const { result } = renderHook(() =>
      useCommandCollection({ initialItems, onPageChange }),
    )

    act(() => result.current.reset("status"))

    expect(result.current.page?.value).toBe("status")
    expect(onPageChange).toHaveBeenCalledTimes(1)
    expect(onPageChange).toHaveBeenLastCalledWith(initialItems[0])
  })

  test("should not call onPageChange when reset keeps the page", () => {
    const onPageChange = vi.fn()
    const { result } = renderHook(() =>
      useCommandCollection({ initialItems, onPageChange }),
    )

    act(() => result.current.reset())

    expect(result.current.page).toBeNull()
    expect(onPageChange).not.toHaveBeenCalled()
  })
})
