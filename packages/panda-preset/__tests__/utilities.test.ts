import { defaultBaseConfig } from "../../react/src/preset-base"
import { utilities } from "../src/utilities"

const base = defaultBaseConfig.utilities as Record<string, any>
const preset = utilities as Record<string, any>

const theme = (category: string) => ({ md: `var(--${category}-md)` })

const args = (raw: unknown) => ({
  raw,
  token: Object.assign((path: string) => `var(--${path})`, {
    raw: (path: string) =>
      path.endsWith(".md") ? { value: "48rem" } : undefined,
  }),
  utils: {
    colorMix: (value: unknown) =>
      value === "red/50"
        ? { invalid: false, color: "red", value: "mix" }
        : { invalid: true, value },
  },
})

const lookup = (tokens: any, raw: any) => {
  const value = Array.isArray(tokens) ? raw : tokens?.[raw]
  return value?.ref ?? value ?? raw
}

const describeUtility = ({ values, transform, ...rest }: any) => {
  const resolved = typeof values === "function" ? values(theme) : values
  const tokens = typeof resolved === "string" ? theme(resolved) : resolved
  const { currentBg, ...options } = resolved ?? {}
  const samples = [
    ...(Array.isArray(resolved) ? resolved : Object.keys(options)),
    ...["red", "red/50", "currentBg", "auto", "auto-gpu", "none", "text"],
    ...["md", "10px", "45deg", "45", 45, "var(--x)", true, false],
  ]
  return {
    ...rest,
    values: resolved && typeof resolved === "object" ? options : resolved,
    currentBg: currentBg?.ref ?? currentBg,
    output:
      transform &&
      samples.map((raw) => transform(lookup(tokens, raw), args(raw))),
  }
}

test("defines the same utilities as the base config", () => {
  expect(Object.keys(preset)).toEqual(Object.keys(base))
})

test.each(Object.keys(base))("%s matches the base config", (name) => {
  expect(describeUtility(preset[name])).toEqual(describeUtility(base[name]))
})
