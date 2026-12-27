import { ChakraProvider, defaultSystem } from "@chakra-ui/react"
import { renderHook } from "@testing-library/react"
import { type UseChartProps, useChart } from "../src"

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <ChakraProvider value={defaultSystem}>{children}</ChakraProvider>
)

type Item = { name: string; value: number }

const createData = (): Item[] => [
  { name: "a", value: 2 },
  { name: "b", value: 3 },
  { name: "c", value: 1 },
]

const names = (data: Item[]) => data.map((item) => item.name)

describe("useChart inputs", () => {
  test("sort does not reorder the data passed in", () => {
    const data = createData()
    const { result } = renderHook(
      () => useChart({ data, sort: { by: "value", direction: "desc" } }),
      { wrapper },
    )

    expect(names(result.current.data)).toEqual(["b", "a", "c"])
    expect(names(data)).toEqual(["a", "b", "c"])
  })

  test("sort accepts frozen data", () => {
    const data = Object.freeze(createData()) as Item[]
    const { result } = renderHook(
      () => useChart({ data, sort: { by: "value", direction: "asc" } }),
      { wrapper },
    )

    expect(names(result.current.data)).toEqual(["c", "a", "b"])
  })

  test("removing sort restores the original order", () => {
    const data = createData()
    const { result, rerender } = renderHook(
      (props: UseChartProps<Item>) => useChart(props),
      {
        wrapper,
        initialProps: { data, sort: { by: "value", direction: "desc" } },
      },
    )

    rerender({ data })
    expect(names(result.current.data)).toEqual(["a", "b", "c"])
  })

  test("groupBy follows the sorted order", () => {
    const data = createData()
    const { result } = renderHook(
      () => useChart({ data, sort: { by: "value", direction: "desc" } }),
      { wrapper },
    )

    const groups = result.current.groupBy("name")
    expect(groups.map((group) => group[0].name)).toEqual(["b", "a", "c"])
  })

  test("getSeries does not keep the color of an earlier item", () => {
    const series: UseChartProps<Item>["series"] = [{ name: "value" }]
    const { result } = renderHook(
      () => useChart({ data: createData(), series }),
      { wrapper },
    )

    const getColor = (color: string) =>
      result.current.getSeries({ dataKey: "value", payload: { color } })?.color

    expect(getColor("red")).toBe("red")
    expect(getColor("blue")).toBe("blue")
    expect(series).toEqual([{ name: "value" }])
  })
})
