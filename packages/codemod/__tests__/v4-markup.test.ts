import { describe, expect, test } from "vitest"
import type { Diagnostic } from "../src/transform"
import transform from "../src/transforms/v4/markup"
import {
  applyTransform,
  applyTransformMultiple,
  createTestProject,
} from "./test-utils"

const wrap = (code: string) =>
  `import { Box, PinInput, SegmentGroup } from "@chakra-ui/react"
const a = ${code}`

async function run(code: string) {
  const once = await applyTransform(transform, code)
  expect(await applyTransformMultiple(transform, code)).toBe(once)
  return once
}

function getWarnings(code: string) {
  const warnings: string[] = []
  const project = createTestProject()
  transform(project.createSourceFile("test.tsx", wrap(code)), {
    project,
    filePath: "test.tsx",
    dry: true,
    report: (d: Omit<Diagnostic, "file">) => warnings.push(d.message),
  })
  return warnings
}

describe("v4/markup", () => {
  test("renders one hidden input per segment group", async () => {
    const output = await run(
      wrap(`<SegmentGroup.Root>
  {items.map((item) => (
    <SegmentGroup.Item key={item} value={item}>
      <SegmentGroup.ItemText>{item}</SegmentGroup.ItemText>
      <SegmentGroup.ItemHiddenInput />
    </SegmentGroup.Item>
  ))}
</SegmentGroup.Root>`),
    )
    expect(output).not.toContain("ItemHiddenInput")
    expect(output).toMatch(
      /\)\)\}\s*<SegmentGroup\.HiddenInput \/>\s*<\/SegmentGroup\.Root>/,
    )
  })

  test("migrates flat segment group imports", async () => {
    const output = await run(
      `import { SegmentGroupItem, SegmentGroupItemHiddenInput, SegmentGroupRoot } from "@chakra-ui/react"
const a = <SegmentGroupRoot><SegmentGroupItem value="a"><SegmentGroupItemHiddenInput /></SegmentGroupItem><SegmentGroupItem value="b"><SegmentGroupItemHiddenInput /></SegmentGroupItem></SegmentGroupRoot>`,
    )
    expect(output).not.toContain("ItemHiddenInput")
    expect(output.match(/<SegmentGroupHiddenInput \/>/g)).toHaveLength(1)
  })

  test("removes a hidden input with a closing tag", async () => {
    const output = await run(
      wrap(
        `<SegmentGroup.Root><SegmentGroup.Item value="a"><SegmentGroup.ItemHiddenInput></SegmentGroup.ItemHiddenInput></SegmentGroup.Item></SegmentGroup.Root>`,
      ),
    )
    expect(output).not.toContain("ItemHiddenInput")
    expect(output).toContain("<SegmentGroup.HiddenInput />")
  })

  test("keeps the flat import when a usage can't be migrated", async () => {
    const source = `import { SegmentGroupItem, SegmentGroupItemHiddenInput, SegmentGroupRoot } from "@chakra-ui/react"
const Item = () => <SegmentGroupItem value="a"><SegmentGroupItemHiddenInput /></SegmentGroupItem>
const a = <SegmentGroupRoot><SegmentGroupItem value="b"><SegmentGroupItemHiddenInput /></SegmentGroupItem></SegmentGroupRoot>`
    const output = await run(source)
    expect(output.match(/SegmentGroupItemHiddenInput/g)).toHaveLength(3)
  })

  test("keeps a placeholder from a spread", async () => {
    const output = await run(
      wrap(
        `<PinInput.Root
  count={2} // digits
  placeholder="*"
><PinInput.Input index={0} {...rest} /></PinInput.Root>`,
      ),
    )
    expect(output).toMatch(/placeholder=['"]\*['"] \{\.\.\.rest\}/)
    expect(output).toContain("// digits")
  })

  test("moves the pin input placeholder", async () => {
    const output = await run(
      wrap(
        `<PinInput.Root placeholder="*" count={2}><PinInput.Input index={0} /><PinInput.Input index={1} placeholder="-" /></PinInput.Root>`,
      ),
    )
    expect(output).toContain("<PinInput.Root count={2}>")
    expect(output).toMatch(/index=\{0\} placeholder=['"]\*['"]/)
    expect(output).toMatch(/index=\{1\} placeholder=['"]-['"]/)
  })

  test.each([
    ["[data-scope=field][data-part=input]", "[data-field-control]"],
    ["[data-scope=dialog][data-part=content]", "[data-dialog-content]"],
    [
      "& [data-part='item'][data-scope='menu']:hover",
      "& [data-menu-item]:hover",
    ],
    [
      "[data-scope=segment-group][data-part=item]",
      "[data-segmented-control-item]",
    ],
    [
      "[data-scope=steps][data-part=prev-trigger]",
      "[data-steps-previous-trigger]",
    ],
  ])("%s", async (from, to) => {
    expect(await run(wrap(`<Box css={{ "${from}": {} }} />`))).toContain(to)
    expect(getWarnings(`document.querySelector(\`${from} \${b}\`)`)).toEqual([])
  })

  test.each([
    '<Box css={{ "[data-part=item]": {} }} />',
    'el.getAttribute("data-scope")',
    '"[data-scope=custom][data-part=item]"',
    "<SegmentGroup.Root><SegmentGroup.ItemHiddenInput ref={ref} /></SegmentGroup.Root>",
    '"[data-scope=editable][data-part=label]"',
    "<SegmentGroup.ItemHiddenInput />",
    '<PinInput.Root placeholder="*" />',
  ])("reports %s", (source) => {
    expect(getWarnings(source)).toHaveLength(1)
  })

  test("leaves files without Chakra alone", async () => {
    const source = `const a = "[data-scope=dialog][data-part=content]"`
    expect(await run(source)).toContain(
      "[data-scope=dialog][data-part=content]",
    )
  })
})
