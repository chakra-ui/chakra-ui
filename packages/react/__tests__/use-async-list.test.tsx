import { act, renderHook } from "@testing-library/react"
import { type AsyncListLoadDetails, useAsyncList } from "../src/hooks"

const createLoader = () => {
  const signals: AbortSignal[] = []
  const load = (details: AsyncListLoadDetails) => {
    signals.push(details.signal)
    return new Promise<string[]>(() => {})
  }
  return { load, signals }
}

describe("useAsyncList", () => {
  test("should stop loading when load is removed", () => {
    const { load, signals } = createLoader()
    const { result, rerender } = renderHook(
      ({ query }) =>
        useAsyncList({ filterText: query, load: query ? load : undefined }),
      { initialProps: { query: "a" } },
    )

    expect(result.current.loading).toBe(true)

    rerender({ query: "" })

    expect(signals[0].aborted).toBe(true)
    expect(result.current.loading).toBe(false)
  })

  test("should cancel the next page when load is removed", async () => {
    const signals: AbortSignal[] = []
    const load = ({ cursor, signal }: AsyncListLoadDetails) => {
      signals.push(signal)
      return cursor
        ? new Promise<never>(() => {})
        : Promise.resolve({ items: ["Apple"], cursor: "2" })
    }
    const { result, rerender } = renderHook(
      ({ query }) =>
        useAsyncList({ filterText: query, load: query ? load : undefined }),
      { initialProps: { query: "a" } },
    )

    await act(async () => {})
    act(() => result.current.loadMore())
    rerender({ query: "" })

    expect(signals[1].aborted).toBe(true)
    expect(result.current.loading).toBe(false)
  })

  test("should cancel the next page when unmounted", async () => {
    const { load, signals } = createLoader()
    const { result, unmount } = renderHook(() =>
      useAsyncList({
        load: (details) =>
          details.cursor
            ? load(details)
            : Promise.resolve({ items: ["Apple"], cursor: "2" }),
      }),
    )

    await act(async () => {})
    act(() => result.current.loadMore())
    expect(signals[0].aborted).toBe(false)

    unmount()

    expect(signals[0].aborted).toBe(true)
  })

  test("should cancel the request when load is removed for the same text", async () => {
    const signals: AbortSignal[] = []
    let resolve!: (items: string[]) => void
    const load = ({ signal }: AsyncListLoadDetails) => {
      signals.push(signal)
      return new Promise<string[]>((r) => {
        resolve = r
      })
    }
    const { result, rerender } = renderHook(
      ({ enabled }) =>
        useAsyncList({ filterText: "a", load: enabled ? load : undefined }),
      { initialProps: { enabled: true } },
    )

    rerender({ enabled: false })

    expect(signals[0].aborted).toBe(true)
    expect(result.current.loading).toBe(false)

    await act(async () => resolve(["Apple"]))
    expect(result.current.items).toEqual([])
  })

  test("should load when load is added for the same text", async () => {
    const load = vi.fn(async () => ["Apple"])
    const { result, rerender } = renderHook(
      ({ enabled }) =>
        useAsyncList({ filterText: "a", load: enabled ? load : undefined }),
      { initialProps: { enabled: false } },
    )
    expect(load).not.toHaveBeenCalled()

    rerender({ enabled: true })
    await act(async () => {})

    expect(result.current.items).toEqual(["Apple"])
    expect(result.current.loading).toBe(false)
  })

  test("should not load again when load is a new function", () => {
    const load = vi.fn(() => new Promise<string[]>(() => {}))
    const { rerender } = renderHook(() => useAsyncList({ load: () => load() }))

    rerender()

    expect(load).toHaveBeenCalledTimes(1)
  })
})
