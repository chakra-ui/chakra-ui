import { describe, expect, test } from "vitest"
import type { Diagnostic } from "../src/transform"
import transform from "../src/transforms/v4/manual"
import { applyTransform, createTestProject } from "./test-utils"

const wrap = (code: string) =>
  `import { Editable, Field, Steps, StepsItem, useSteps } from "@chakra-ui/react"
const a = ${code}`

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

const NO_TEXT = "Editable no longer stores its text."
const NO_ITEMS = "Steps now needs the list of steps."

describe("v4/manual", () => {
  test.each([
    ["<Editable.Root />", [NO_TEXT]],
    [
      "<Editable.Root value={name} onValueChange={save} />",
      [
        NO_TEXT,
        "`value` was removed from Editable.",
        "`onValueChange` was removed from Editable.",
      ],
    ],
    [
      '<Editable.Root getValueText={getText} activationMode="focus" />',
      ['`activationMode="focus"` was removed.'],
    ],
    [
      "<Steps.Root count={3} defaultStep={1} />",
      [
        NO_ITEMS,
        "`count` was removed from Steps.",
        "`defaultStep` was removed from Steps.",
      ],
    ],
    ["<Steps.Item index={0} />", ["`Steps.Item` no longer takes `index`."]],
    ["<StepsItem index={0} />", ["`Steps.Item` no longer takes `index`."]],
    ["useSteps()", [NO_ITEMS]],
    [
      "<Steps.Root {...props} count={3} />",
      ["`count` was removed from Steps."],
    ],
    [
      "useSteps({ items, isStepValid })",
      ["`isStepValid` was removed from Steps."],
    ],
  ])("reports %s", (source, expected) => {
    expect(getWarnings(source)).toEqual(expected)
  })

  test.each([
    "<Editable.Root getValueText={() => name} onCommit={save} />",
    "<Steps.Root items={steps} defaultValue='a' onValueChange={save} />",
    "<Steps.Content value='a' />",
    "<Editable.Root {...props} />",
    "useSteps({ ...options })",
    "<Field.Root invalid required readOnly />",
  ])("accepts %s", (source) => {
    expect(getWarnings(source)).toEqual([])
  })

  test("renames the manual activation mode", async () => {
    const output = await applyTransform(
      transform,
      wrap('<Editable.Root activationMode="none" />'),
    )
    expect(output).toContain('activationMode="manual"')
  })
})
