import { describe, expect, test } from "vitest"
import type { Diagnostic } from "../src/transform"
import transform from "../src/transforms/v4/methods"
import {
  applyTransform,
  applyTransformMultiple,
  createTestProject,
} from "./test-utils"

const wrap = (code: string) =>
  `import { Carousel, Combobox, Dialog, useCarousel, useMarquee, useNumberInput, useSteps, useTagsInput, useActionBar, useTour, useTabsContext } from "@chakra-ui/react"
const App = () => {
  ${code}
}`

async function run(code: string) {
  const once = await applyTransform(transform, wrap(code))
  expect(await applyTransformMultiple(transform, wrap(code))).toBe(once)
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

describe("v4/methods", () => {
  test.each([
    [
      "const c = useCarousel(); return () => c.scrollPrev()",
      "c.scrollPrevious()",
    ],
    ["const { scrollPrev } = useCarousel()", "{ scrollPrevious: scrollPrev }"],
    ["const { scrollPrev: back } = useCarousel()", "{ scrollPrevious: back }"],
    ["const m = useMarquee(); const { resume } = m", "{ play: resume }"],
    [
      "const tabs = useTabsContext(); tabs.selectPrev()",
      "tabs.selectPrevious()",
    ],
    [
      "return <Carousel.Context>{(api) => <a onClick={() => api.scrollPrev()} />}</Carousel.Context>",
      "api.scrollPrevious()",
    ],
    [
      "return <Carousel.Context>{({ canScrollPrev }) => canScrollPrev}</Carousel.Context>",
      "{ canScrollPrevious: canScrollPrev }",
    ],
    ["useCarousel().scrollPrev()", "useCarousel().scrollPrevious()"],
    ["const c = useCarousel(); c!.scrollPrev()", "c!.scrollPrevious()"],
    ["const c = useCarousel(); c['scrollPrev']()", "c['scrollPrevious']()"],
    [
      "const { resume, ...rest } = useMarquee(); rest.togglePause()",
      "rest.togglePlaying()",
    ],
    [
      "const s = useSteps(); s.getPrevTriggerProps()",
      "s.getPreviousTriggerProps()",
    ],
    ["const t = useTagsInput(); t.clearValue()", "t.clearValue()"],
    [
      "const s = useSteps(); s.getItemState({ value })",
      "s.getItemState({ value })",
    ],
  ])("%s", async (source, expected) => {
    expect(getWarnings(source)).toEqual([])
    expect(await run(source)).toContain(expected)
  })

  test("reports removed methods", () => {
    expect(
      getWarnings("const n = useNumberInput(); return n.valueAsNumber"),
    ).toEqual(["`valueAsNumber` was removed from NumberInput."])
    expect(
      getWarnings(
        "return <Combobox.Context>{(c) => c.clearHighlightValue()}</Combobox.Context>",
      ),
    ).toEqual(["`clearHighlightValue` was removed from Combobox."])
  })

  test.each([
    [
      "const t = useTagsInput(); t.clearValue(id)",
      "`clearValue` changed in TagsInput.",
    ],
    [
      "const { clearValue } = useTagsInput(); clearValue(id)",
      "`clearValue` changed in TagsInput.",
    ],
    [
      "const n = useNumberInput(); return n.value",
      "`value` changed in NumberInput.",
    ],
    [
      "const s = useSteps(); s.getItemState({ index })",
      "`getItemState` changed in Steps.",
    ],
    [
      "return useActionBar().portalled",
      "`portalled` was removed from ActionBar.",
    ],
  ])("reports %s", (source, expected) => {
    expect(getWarnings(source)).toEqual([expected])
  })

  test("leaves other objects alone", async () => {
    const source =
      "const tour = useTour(); const list = getList(); list.prev(); return (tour) => tour.prev()"
    const output = await run(source)
    expect(output).toContain("list.prev()")
    expect(output).toContain("tour.prev()")
  })
})
