import { describe, expect, test } from "vitest"
import type { Diagnostic } from "../src/transform"
import transform from "../src/transforms/v4/values"
import {
  applyTransform,
  applyTransformMultiple,
  createTestProject,
} from "./test-utils"

const wrap = (code: string) =>
  `import { Combobox, Input, Marquee, NumberInput, ColorPicker, FileUpload, Menu, PinInput, Tabs, Tooltip, useFileUpload, useTagsInput, RatingGroup, Slider, Toggle, useNumberInput, useTour } from "@chakra-ui/react"
const a = ${code}`

async function run(code: string) {
  const output = await applyTransform(transform, wrap(code))
  return output.slice(output.indexOf("const a = ") + 10).trim()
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

const PERCENT = "formatOptions={{ style: 'percent' }}"

describe("v4/values", () => {
  test.each([
    [
      '<NumberInput.Root defaultValue="10" />',
      "<NumberInput.Root defaultValue={10} />",
    ],
    ['<NumberInput.Root value="-1.5" />', "<NumberInput.Root value={-1.5} />"],
    ['<NumberInput.Root value="" />', "<NumberInput.Root value={null} />"],
    [
      "<NumberInput.Root value={String(count)} />",
      "<NumberInput.Root value={count} />",
    ],
    [
      "<NumberInput.Root value={`${count}`} />",
      "<NumberInput.Root value={count} />",
    ],
    [
      `<NumberInput.Root defaultValue="7" ${PERCENT} />`,
      `<NumberInput.Root defaultValue={0.07} ${PERCENT} />`,
    ],
    [
      "useNumberInput({ defaultValue: '3', clampValueOnBlur: false })",
      "useNumberInput({ defaultValue: 3, allowOutOfRange: true })",
    ],
    [
      "<NumberInput.Root allowOverflow clampValueOnBlur={false} />",
      "<NumberInput.Root allowOutOfRange />",
    ],
    [
      "<NumberInput.Root clampValueOnBlur={clamp} />",
      "<NumberInput.Root allowOutOfRange={clamp === false} />",
    ],
    [
      "<RatingGroup.Root allowHalf count={5} />",
      "<RatingGroup.Root step={0.5} count={5} />",
    ],
    [
      "<RatingGroup.Root allowHalf={half} />",
      "<RatingGroup.Root step={half ? 0.5 : 1} />",
    ],
    [
      "<RatingGroup.Root allowHalf={!full} />",
      "<RatingGroup.Root step={!full ? 0.5 : 1} />",
    ],
    [
      '<Combobox.Root inputBehavior="autohighlight" />',
      "<Combobox.Root autoHighlight />",
    ],
    ['<Combobox.Root inputBehavior="none" />', "<Combobox.Root />"],
    ["<Marquee.Root paused />", "<Marquee.Root playing={false} />"],
    [
      "<Marquee.Root paused={count > 1} />",
      "<Marquee.Root playing={!(count > 1)} />",
    ],
    [
      "<Toggle.Root onPressedChange={setPressed} />",
      "<Toggle.Root onPressedChange={(e) => setPressed(e.pressed)} />",
    ],
    [
      "<Slider.Root aria-label={['Volume']} />",
      "<Slider.Root getAriaLabel={() => 'Volume'} />",
    ],
    [
      "<Slider.Root aria-label={[min, max]} />",
      "<Slider.Root getAriaLabel={({ index }) => [min, max][index]} />",
    ],
    [
      "[{ label: 'Back', action: 'prev' }]",
      "[{ label: 'Back', action: 'previous' }]",
    ],
    [
      "<FileUpload.Root maxFiles={5} />",
      "<FileUpload.Root maxFiles={5} multiple />",
    ],
    ["<FileUpload.Root maxFiles={1} />", "<FileUpload.Root maxFiles={1} />"],
    [
      "<FileUpload.Root maxFiles={MAX} />",
      "<FileUpload.Root maxFiles={MAX} multiple={MAX > 1} />",
    ],
    [
      "useFileUpload({ maxFiles: 5 })",
      "useFileUpload({ maxFiles: 5, multiple: true })",
    ],
    [
      "<FileUpload.Root preventDocumentDrop={false} />",
      '<FileUpload.Root pageDropBehavior="allow" />',
    ],
    [
      "<ColorPicker.Root openAutoFocus={false} />",
      "<ColorPicker.Root initialFocusEl={false} />",
    ],
    ["<Tabs.Root composite={false} />", "<Tabs.Root virtualFocus />"],
    ["<Menu.Root composite />", "<Menu.Root />"],
    ["<PinInput.Root blurOnComplete={false} />", "<PinInput.Root />"],
    ["useTagsInput()", "useTagsInput({ editable: true })"],
    ["useTagsInput({ editable: false })", "useTagsInput({ editable: false })"],
    [
      "<FileUpload.Root maxFiles={5} directory={false} />",
      "<FileUpload.Root maxFiles={5} directory={false} multiple />",
    ],
    [
      "<FileUpload.Root maxFiles={5} directory />",
      "<FileUpload.Root maxFiles={5} directory />",
    ],
    [
      "<FileUpload.Root maxFiles={max} />",
      "<FileUpload.Root maxFiles={max} multiple={(max ?? 1) > 1} />",
    ],
    [
      "<ColorPicker.Root openAutoFocus={false} initialFocusEl={getEl} />",
      "<ColorPicker.Root initialFocusEl={false} />",
    ],
    ["<PinInput.Root selectOnFocus />", "<PinInput.Root />"],
    ["useTagsInput(props)", "useTagsInput({ editable: true, ...props })"],
  ])("%s", async (source, expected) => {
    expect((await run(source)).replace(/^\(\s*([^]*?)\s*\)$/, "$1")).toBe(
      expected,
    )
    expect(await applyTransformMultiple(transform, wrap(source))).toBe(
      await applyTransform(transform, wrap(source)),
    )
  })

  test.each([
    "<NumberInput.Root value={value} />",
    '<NumberInput.Root value="1,234" />',
    "<NumberInput.Root defaultValue='5' formatOptions={options} />",
    '<Combobox.Root inputBehavior="autocomplete" />',
    "<Marquee.Root onPauseChange={onPause} />",
    "<Marquee.Root paused={a || b} />",
    "<NumberInput.Root onValueChange={(e) => save(e.value)} />",
    '<NumberInput.Root value={String(params.get("qty"))} />',
    "<Slider.Root aria-label={labels} />",
    "<Toggle.Root onPressedChange={(on) => api.pressed(on)} />",
    "<Toggle.Root onPressedChange={(pressed) => save(pressed)} />",
    "<Combobox.Root composite={false} />",
    "<PinInput.Root blurOnComplete />",
    '<Tooltip.Root aria-label="Help" />',
    "useTour({ stepId })",
  ])("reports %s", async (source) => {
    expect(getWarnings(source)).toHaveLength(1)
  })

  test.each([
    "<NumberInput.Root defaultValue={10} />",
    "<Toggle.Root onPressedChange={({ pressed }) => save(pressed)} />",
    '<Input value="10" aria-label="Amount" />',
    '<Slider.Thumb aria-label="Volume" />',
    '[{ key: "ArrowLeft", action: "prev" }]',
  ])("leaves %s alone", async (source) => {
    expect(getWarnings(source)).toEqual([])
    expect((await run(source)).replaceAll("'", '"')).toBe(source)
  })

  test("keeps an optional paused uncontrolled", async () => {
    expect(await run("<Marquee.Root paused={props.paused} />")).toContain(
      "playing={props.paused === undefined ? undefined : !props.paused}",
    )
  })

  test("inverts paused from boolean state", async () => {
    const output = await applyTransform(
      transform,
      `import { Marquee } from "@chakra-ui/react"
const App = () => {
  const [paused, setPaused] = useState(false)
  return <Marquee.Root paused={paused} />
}`,
    )
    expect(output).toContain("<Marquee.Root playing={!paused} />")
  })
})
