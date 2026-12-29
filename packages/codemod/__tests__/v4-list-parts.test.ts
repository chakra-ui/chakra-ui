import { describe, expect, test } from "vitest"
import transform from "../src/transforms/v4/list-parts"
import { applyTransform, applyTransformMultiple } from "./test-utils"

describe("v4/list-parts", () => {
  test("wraps items and keeps the input and empty state outside", async () => {
    const source = `
import { Combobox } from "@chakra-ui/react"
const App = () => (
  <Combobox.Content>
    <Combobox.Empty>None</Combobox.Empty>
    {items.map((item) => <Combobox.Item item={item} key={item.value} />)}
  </Combobox.Content>
)`
    expect(await applyTransform(transform, source)).toMatchInlineSnapshot(`
      "import { Combobox } from '@chakra-ui/react'
      const App = () => (
        <Combobox.Content>
          <Combobox.Empty>None</Combobox.Empty>
          <Combobox.List>
            {items.map((item) => (
              <Combobox.Item item={item} key={item.value} />
            ))}
          </Combobox.List>
        </Combobox.Content>
      )
      "
    `)
  })

  test("wraps nested and aliased menus once", async () => {
    const source = `
import { Menu as ChakraMenu } from "@chakra-ui/react"
const App = () => (
  <ChakraMenu.Content>
    <ChakraMenu.Item value="a" />
    <ChakraMenu.Root>
      <ChakraMenu.Content><ChakraMenu.Item value="b" /></ChakraMenu.Content>
    </ChakraMenu.Root>
  </ChakraMenu.Content>
)`
    const result = await applyTransformMultiple(transform, source)
    expect(result.match(/<ChakraMenu\.List>/g)).toHaveLength(2)
    expect(result).toMatchInlineSnapshot(`
      "import { Menu as ChakraMenu } from '@chakra-ui/react'
      const App = () => (
        <ChakraMenu.Content>
          <ChakraMenu.List>
            <ChakraMenu.Item value="a" />
            <ChakraMenu.Root>
              <ChakraMenu.Content>
                <ChakraMenu.List>
                  <ChakraMenu.Item value="b" />
                </ChakraMenu.List>
              </ChakraMenu.Content>
            </ChakraMenu.Root>
          </ChakraMenu.List>
        </ChakraMenu.Content>
      )
      "
    `)
  })

  test("leaves other libraries alone", async () => {
    const source = `
import { Menu } from "@ark-ui/react"
const App = () => <Menu.Content><Menu.Item value="a" /></Menu.Content>`
    expect(await applyTransform(transform, source)).not.toContain("Menu.List")
  })
})
