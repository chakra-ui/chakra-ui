import { describe, expect, test } from "vitest"
import type { Diagnostic } from "../src/transform"
import transform from "../src/transforms/v4/dismissable"
import {
  applyTransform,
  applyTransformMultiple,
  createTestProject,
} from "./test-utils"

const wrap = (code: string) =>
  `import { ActionBar, Command, Tooltip, Dialog, Editable, Menu, Popover, useTour } from "@chakra-ui/react"
const a = ${code}`

async function run(code: string) {
  const output = await applyTransform(transform, wrap(code))
  return output
    .slice(output.indexOf("const a = ") + 10)
    .trim()
    .replace(/^\(\s*([^]*?)\s*\)$/, "$1")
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

const NO_ESCAPE = "(details) => details.reason !== 'escape-key'"

describe("v4/dismissable", () => {
  test.each([
    [
      "<Dialog.Root closeOnInteractOutside={false} />",
      "<Dialog.Root dismissable={isDismissedFromInside} />",
    ],
    [
      "<Popover.Root closeOnEscape={false} />",
      `<Popover.Root dismissable={${NO_ESCAPE}} />`,
    ],
    [
      "<Dialog.Root closeOnEscape={false} closeOnInteractOutside={false} />",
      "<Dialog.Root dismissable={false} />",
    ],
    ["<Dialog.Root closeOnEscape closeOnInteractOutside />", "<Dialog.Root />"],
    [
      "<Dialog.Root modal={false} closeOnEscape={false} />",
      "<Dialog.Root modal={false} dismissable={false} />",
    ],
    [
      "<Dialog.Root role='alertdialog' closeOnInteractOutside />",
      '<Dialog.Root role="alertdialog" dismissable />',
    ],
    [
      "useTour({ steps, closeOnInteractOutside: false })",
      "useTour({ steps, dismissable: isDismissedFromInside })",
    ],
    [
      "<Dialog.Root restoreFocus={false} />",
      "<Dialog.Root finalFocusEl={false} />",
    ],
    [
      "<Popover.Root portalled autoFocus={false} restoreFocus />",
      "<Popover.Root initialFocusEl={false} />",
    ],
    [
      "<Popover.Root autoFocus={false} initialFocusEl={getEl} />",
      "<Popover.Root initialFocusEl={false} />",
    ],
    [
      "<Dialog.Root restoreFocus={false} finalFocusEl={getEl} />",
      "<Dialog.Root finalFocusEl={false} />",
    ],
    [
      "<ActionBar.Root autoFocus={false} portalled={false} />",
      "<ActionBar.Root initialFocusEl={false} />",
    ],
    [
      "<Command.Dialog closeOnEscape={false} closeOnInteractOutside={false} />",
      "<Command.Dialog dismissable={false} />",
    ],
    [
      "<Dialog.Root {...props} closeOnEscape={false} closeOnInteractOutside={false} />",
      "<Dialog.Root {...props} dismissable={false} />",
    ],
    [
      "<Dialog.PropsProvider value={{ restoreFocus: false }} />",
      "<Dialog.PropsProvider value={{ finalFocusEl: false }} />",
    ],
    ["<Tooltip.Root closeOnEscape />", "<Tooltip.Root />"],
  ])("%s", async (source, expected) => {
    expect(getWarnings(source)).toEqual([])
    expect(await run(source)).toBe(expected)
    expect(await applyTransformMultiple(transform, wrap(source))).toBe(
      await applyTransform(transform, wrap(source)),
    )
  })

  test("imports isDismissedFromInside once", async () => {
    const source = `import { DialogRoot } from "@chakra-ui/react/dialog"
const a = [<DialogRoot closeOnInteractOutside={false} />, <DialogRoot closeOnInteractOutside={false} />]`
    const output = await applyTransform(transform, source)
    expect(output).toContain(
      "import { isDismissedFromInside } from '@chakra-ui/react'",
    )
    expect(output.match(/import \{ isDismissed/g)).toHaveLength(1)
  })

  test.each([
    "<Dialog.Root closeOnInteractOutside={!saving} />",
    "<Dialog.Root modal={modal} closeOnEscape={false} />",
    "<Dialog.Root trapFocus={false} />",
    "<Menu.Root onInteractOutside={close} />",
    "useTour({ closeOnEscape })",
    "<Dialog.Root {...props} closeOnEscape={false} />",
    "<Dialog.PropsProvider value={{ closeOnEscape: false }} />",
    "<ActionBar.Root autoFocus />",
    "<Tooltip.Root closeOnEscape={false} />",
  ])("reports %s", async (source) => {
    expect(getWarnings(source)).toHaveLength(1)
    expect(await run(source)).toBe(source)
  })

  test("leaves other components alone", async () => {
    const source =
      "<Editable.Root onInteractOutside={save} closeOnEscape={false} />"
    expect(getWarnings(source)).toEqual([])
    expect(await run(source)).toBe(source)
  })
})
