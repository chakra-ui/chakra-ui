import { defaultSystem } from "../src"

const { css, _config } = defaultSystem

const getVars = (value: string) => value.match(/--[\w-]+/g) ?? []

describe("auto style values", () => {
  // A CSS declaration is dropped when any `var()` in it has no value.
  test.each([
    ["filter", css({ filter: "auto" })],
    ["backdropFilter", css({ backdropFilter: "auto" })],
  ])("every variable used by %s has a default", (prop, styles) => {
    const vars = getVars(styles[prop])
    expect(vars.length).toBeGreaterThan(0)
    expect(Object.keys(_config.globalCss!["*"])).toEqual(
      expect.arrayContaining(vars),
    )
  })

  test("translate works with a single axis", () => {
    expect(css({ translate: "auto", translateX: "4" })).toEqual({
      "--translate-x": "var(--chakra-spacing-4)",
      translate: "var(--translate-x, 0) var(--translate-y, 0)",
    })
  })
})
