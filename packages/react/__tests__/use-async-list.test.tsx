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
})
