import { DatePicker, LocaleProvider } from "@chakra-ui/react"
import { datePickerSlotRecipe as pandaSlotRecipe } from "../../panda-preset/src/slot-recipes/date-picker"
import { datePickerSlotRecipe } from "../src/theme/recipes/date-picker"
import { render } from "./core/render"

const Selects = () => (
  <DatePicker.Root inline>
    <DatePicker.Content>
      <DatePicker.View view="day">
        <DatePicker.MonthSelect />
        <DatePicker.YearSelect />
      </DatePicker.View>
    </DatePicker.Content>
  </DatePicker.Root>
)

describe("DatePicker month and year select", () => {
  test.each([
    ["react recipe", datePickerSlotRecipe.base as Record<string, any>],
    ["panda-preset recipe", pandaSlotRecipe.base as Record<string, any>],
  ])("%s places the chevron on the side of the end padding", (_name, base) => {
    for (const select of [base.monthSelect, base.yearSelect]) {
      expect(select).toMatchObject({
        pe: "8",
        backgroundPosition: "right 0.375rem center",
        "&[dir=rtl]": { backgroundPosition: "left 0.375rem center" },
      })
    }
  })

  // The chevron styles rely on the `dir` attribute of the select
  test("sets the direction of the locale on the selects", () => {
    const { getAllByRole } = render(
      <LocaleProvider locale="fa-IR">
        <Selects />
      </LocaleProvider>,
    )
    const selects = getAllByRole("combobox")
    expect(selects).toHaveLength(2)
    for (const select of selects) expect(select).toHaveAttribute("dir", "rtl")
  })

  test("keeps the selects left-to-right without a locale", () => {
    const { getAllByRole } = render(
      <div dir="rtl">
        <Selects />
      </div>,
    )
    for (const select of getAllByRole("combobox")) {
      expect(select).toHaveAttribute("dir", "ltr")
    }
  })
})
