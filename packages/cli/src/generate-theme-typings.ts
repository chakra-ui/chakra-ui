import { writeFileSync } from "node:fs"
import { themeKeyConfiguration } from "./config.js"
import {
  TypingsTemplate,
  createThemeTypingsInterface,
} from "./create-theme-typings-interface.js"
import {
  resolveOutputPath,
  themeInterfaceDestination,
} from "./resolve-output-path.js"

export async function generateThemeTypings({
  theme,
  out,
  strictComponentTypes,
  format,
  strictTokenTypes,
  template,
  onError,
}: {
  theme: Record<string, any>
  out?: string
  strictComponentTypes?: boolean
  format?: boolean
  strictTokenTypes?: boolean
  template?: TypingsTemplate
  onError?: () => void
}) {
  console.error("Generating Theme Typings")

  try {
    const start = process.hrtime.bigint()

    const typings = await createThemeTypingsInterface(theme, {
      config: themeKeyConfiguration,
      strictComponentTypes,
      format,
      strictTokenTypes,
      template,
    })

    const outPath = await resolveOutputPath(out)

    writeFileSync(outPath, typings, "utf8")

    const end = process.hrtime.bigint()
    const duration = (Number(end - start) / 1e9).toFixed(2)

    console.error(`Done in ${duration}s`)
  } catch (e) {
    console.error("An error occurred")
    if (e instanceof Error) {
      console.error(e.message)
    }
    onError?.()
  }
}

export { themeInterfaceDestination }
