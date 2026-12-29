import { describe, expect, test } from "vitest"
import type { Diagnostic } from "../src/transform"
import transform from "../src/transforms/v4/defaults"
import {
  applyTransform,
  applyTransformMultiple,
  createTestProject,
} from "./test-utils"

const wrap = (jsx: string) =>
  `import { PinInput, Progress, ProgressCircle, usePinInput, useProgress } from "@chakra-ui/react"
const App = () => (${jsx})`

async function run(jsx: string) {
  const output = await applyTransform(transform, wrap(jsx))
  return output.slice(output.indexOf("() => ") + 6).trim()
}

function getWarnings(jsx: string) {
  const warnings: string[] = []
  const project = createTestProject()
  transform(project.createSourceFile("test.tsx", wrap(jsx)), {
    project,
    filePath: "test.tsx",
    dry: true,
    report: (d: Omit<Diagnostic, "file">) => warnings.push(d.message),
  })
  return warnings
}

describe("v4/defaults", () => {
  test("adds the number of rendered inputs", async () => {
    expect(
      await run(
        `<PinInput.Root otp><PinInput.Control><PinInput.Input index={0} /><PinInput.Input index={1} /></PinInput.Control></PinInput.Root>`,
      ),
    ).toContain("<PinInput.Root count={2} otp>")
  })

  test.each([
    ["Array.from({ length: size }).map((_, i) => INPUT)", "size"],
    ["Array.from({ length: 6 }, (_, i) => INPUT)", "6"],
    ["[0, 1, 2].map((i) => INPUT)", "3"],
  ])("reads the count from %s", async (loop, count) => {
    const input = "<PinInput.Input key={i} index={i} />"
    expect(
      await run(
        `<PinInput.Root {...rest}>{${loop.replace("INPUT", input)}}</PinInput.Root>`,
      ),
    ).toContain(`<PinInput.Root count={${count}} {...rest}>`)
  })

  test.each([
    "<PinInput.Root>{items.map((i) => <PinInput.Input index={i} />)}</PinInput.Root>",
    "<PinInput.Root><PinInput.Input index={0} />{long && <PinInput.Input index={1} />}</PinInput.Root>",
    "<PinInput.Root><Fields /></PinInput.Root>",
    "<PinInput.Root><PinInput.Input index={0} />{children}</PinInput.Root>",
    "<PinInput.Root><PinInput.Input index={0} /><Fields /></PinInput.Root>",
    "<PinInput.Root>{[0, 1].map((i) => { if (i === hidden) return null; return <PinInput.Input index={i} /> })}</PinInput.Root>",
    "<PinInput.Root {...props} />",
    "usePinInput()",
    "usePinInput({ otp: true })",
  ])("reports a count it can't know: %s", async (jsx) => {
    expect(getWarnings(jsx)).toEqual(["PinInput now throws without a `count`."])
    expect(await run(jsx)).not.toContain("count")
  })

  test.each([
    ["<Progress.Root />", "<Progress.Root value={50} />"],
    [
      '<ProgressCircle.Root min={10} max="20" />',
      '<ProgressCircle.Root value={15} min={10} max="20" />',
    ],
    ["useProgress()", "useProgress({ value: 50 })"],
    ["useProgress({ max: 10 })", "useProgress({ value: 5, max: 10 })"],
  ])("keeps the v3 starting value: %s", async (jsx, expected) => {
    expect(await run(jsx)).toBe(expected)
    expect(getWarnings(jsx)).toEqual([])
  })

  test("reports a starting value it can't know", () => {
    expect(getWarnings("<Progress.Root max={total} />")).toHaveLength(1)
    expect(getWarnings("useProgress({ max })")).toHaveLength(1)
    expect(getWarnings("<Progress.Root {...props} />")).toHaveLength(1)
    expect(getWarnings("useProgress({ ...props })")).toHaveLength(1)
  })

  test.each([
    "<PinInput.Root count={4} />",
    "<Progress.Root value={null} />",
    "<Progress.Root defaultValue={20} />",
    "useProgress({ value })",
    "useProgress(options)",
  ])("leaves %s alone", async (jsx) => {
    expect(await run(jsx)).toBe(jsx)
    expect(getWarnings(jsx)).toEqual([])
  })

  test("doesn't count the inputs of another root", async () => {
    const root = "<PinInput.Root><PinInput.Input index={0} /></PinInput.Root>"
    const output = await run(`<div><PinInput.Root {...a} />${root}</div>`)
    expect(output).toContain("<PinInput.Root {...a} />")
    expect(output).toContain("<PinInput.Root count={1}>")
  })

  test("is idempotent", async () => {
    const source = wrap(
      "<><Progress.Root /><PinInput.Root><PinInput.Input index={0} /></PinInput.Root></>",
    )
    expect(await applyTransformMultiple(transform, source)).toBe(
      await applyTransform(transform, source),
    )
  })
})
