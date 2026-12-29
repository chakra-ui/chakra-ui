import { describe, expect, test } from "vitest"
import transform from "../src/transforms/v4/list-parts"
import {
  applyTransform,
  applyTransformMultiple,
  createTestProject,
} from "./test-utils"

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

  test("wraps the children of a content wrapper", async () => {
    const source = `import { Select as ChakraSelect } from "@chakra-ui/react"
export function SelectContent(props) {
  const { portalled = true, ...rest } = props
  return <ChakraSelect.Content {...rest} ref={props.ref} />
}`
    const output = await applyTransform(transform, source)
    expect(output.replace(/\s+/g, " ")).toContain(
      "<ChakraSelect.Content {...rest} ref={props.ref}> <ChakraSelect.List>{rest.children}</ChakraSelect.List> </ChakraSelect.Content>",
    )
    expect(await applyTransformMultiple(transform, source)).toBe(output)
  })

  test.each([
    "(props) => <Menu.Content {...props}></Menu.Content>",
    "({ portalRef, ...props }) => <Menu.Content {...props} />",
    `(props) => <Menu.Content
      {...props} // forwarded
    />`,
  ])("wraps %s", async (source) => {
    const code = `import { Menu } from "@chakra-ui/react"\nconst A = ${source}`
    const output = await applyTransform(transform, code)
    expect(output).toContain("<Menu.List>{props.children}</Menu.List>")
    expect(await applyTransformMultiple(transform, code)).toBe(output)
  })

  test.each([
    "() => <Menu.Content {...getProps()} />",
    "() => { const styles = { maxH: 1 }; return <Menu.Content {...styles} /> }",
    "({ children, ...rest }) => <Menu.Content {...rest} />",
    "(props) => <Menu.Content asChild {...props} />",
    "({ children }) => <Menu.Content children={children} />",
  ])("reports %s", (source) => {
    const project = createTestProject()
    const warnings: string[] = []
    const code = `import { Menu } from "@chakra-ui/react"\nconst A = ${source}`
    const file = project.createSourceFile("test.tsx", code)
    transform(file, {
      project,
      filePath: "test.tsx",
      dry: true,
      report: (d: { message: string }) => warnings.push(d.message),
    })
    expect(warnings).toEqual([
      "`Menu.Content` now needs its items inside `Menu.List`.",
    ])
    expect(file.getFullText()).toBe(code)
  })

  test("leaves other libraries alone", async () => {
    const source = `
import { Menu } from "@ark-ui/react"
const App = () => <Menu.Content><Menu.Item value="a" /></Menu.Content>`
    expect(await applyTransform(transform, source)).not.toContain("Menu.List")
  })
})
