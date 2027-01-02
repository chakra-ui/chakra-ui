import preset from "../../panda-preset/src"
import * as buttons from "../src/components/button"

// Panda only generates variant CSS for the components a recipe lists.
test("the button recipe lists every button component", () => {
  const components = Object.keys(buttons).filter(
    (name) => /^[A-Z]/.test(name) && !name.endsWith("Provider"),
  )
  expect(preset.theme?.recipes?.button?.jsx).toEqual(
    expect.arrayContaining(components),
  )
})
