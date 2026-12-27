import { describe, expect, test } from "vitest"
import { calc } from "../src/styled-system/calc"

describe("calc", () => {
  test("keeps custom property names that contain calc", () => {
    expect(calc.negate("var(--chakra-spacing-calc)")).toBe(
      "calc(var(--chakra-spacing-calc) * -1)",
    )
    expect(calc.add("var(--calc-size)", "1rem")).toBe(
      "calc(var(--calc-size) + 1rem)",
    )
  })

  test("unwraps a nested calc expression", () => {
    expect(calc.add("calc(var(--chakra-spacing-4) * 2)", "1rem")).toBe(
      "calc((var(--chakra-spacing-4) * 2) + 1rem)",
    )
    expect(calc("1rem").add("2rem").multiply(2).toString()).toBe(
      "calc((1rem + 2rem) * 2)",
    )
  })

  test("negates plain lengths without wrapping them", () => {
    expect(calc.negate("1rem")).toBe("-1rem")
    expect(calc.negate("-1rem")).toBe("1rem")
  })
})
