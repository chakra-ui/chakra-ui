import { ChakraProvider, defaultSystem } from "@chakra-ui/react"
import { renderHook } from "@testing-library/react"
import { useChart } from "../src"

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <ChakraProvider value={defaultSystem}>{children}</ChakraProvider>
)

describe("useChart", () => {
  test("getMin and getMax find the extents of the data", () => {
    const data = [{ value: 4 }, { value: -2 }, { value: 9 }, { value: 1 }]
    const { result } = renderHook(() => useChart({ data }), { wrapper })

    expect(result.current.getMin("value")).toBe(-2)
    expect(result.current.getMax("value")).toBe(9)
  })

  test("getMin, getMax and getValuePercent work with a large data set", () => {
    const data = Array.from({ length: 200_000 }, (_, i) => ({
      value: i % 1000,
    }))
    data[123_456] = { value: -5 }
    data[150_000] = { value: 5000 }
    const { result } = renderHook(() => useChart({ data }), { wrapper })

    expect(result.current.getMin("value")).toBe(-5)
    expect(result.current.getMax("value")).toBe(5000)
    expect(
      result.current.getValuePercent("value", 2500, ({ min, max }) => [
        min,
        max,
      ]),
    ).toBeCloseTo((2505 / 5005) * 100)
  })
})
