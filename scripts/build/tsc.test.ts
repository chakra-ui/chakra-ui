import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import ts from "typescript"
import { afterEach, beforeEach, describe, expect, it } from "vitest"
import { addRelativeExtensions } from "./tsc"

const files = {
  "package.json": `{ "name": "pkg", "type": "module", "types": "./types/index.d.ts" }`,
  "types/index.d.ts": `export * from "./button";\nexport * from "./card";\n`,
  "types/button.d.ts": `export declare const Button: "button";\n`,
  "types/card/index.d.ts": `export * from "./card";\nexport type Parent = typeof import("..");\n`,
  "types/card/card.d.ts": `import type { Card as Self } from ".";\nimport type { ReactNode } from "react";\nexport declare const Card: "card";\nexport type Same = typeof Self;\nexport type Node = ReactNode;\n`,
  "consumer.ts": `import { Button, Card, type Parent } from "./types/index.js"\nexport const button: "button" = Button\nexport const card: "card" = Card\nexport const parent: Parent["Button"] = Button\n`,
}

describe("addRelativeExtensions", () => {
  let dir: string

  const read = (file: string) => readFileSync(join(dir, file), "utf8")

  const typecheck = () => {
    const program = ts.createProgram([join(dir, "consumer.ts")], {
      module: ts.ModuleKind.NodeNext,
      moduleResolution: ts.ModuleResolutionKind.NodeNext,
      noEmit: true,
      skipLibCheck: true,
      strict: true,
      types: [],
    })
    return ts.getPreEmitDiagnostics(program).map((d) => d.code)
  }

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "chakra-dts-"))
    for (const [file, content] of Object.entries(files)) {
      mkdirSync(dirname(join(dir, file)), { recursive: true })
      writeFileSync(join(dir, file), content)
    }
  })

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true })
  })

  it("rewrites sibling files and directory indexes, and leaves packages alone", () => {
    addRelativeExtensions(join(dir, "types"))

    expect(read("types/index.d.ts")).toBe(
      `export * from "./button.js";\nexport * from "./card/index.js";\n`,
    )
    expect(read("types/card/index.d.ts")).toBe(
      `export * from "./card.js";\nexport type Parent = typeof import("../index.js");\n`,
    )
    expect(read("types/card/card.d.ts")).toContain(`from "./index.js"`)
    expect(read("types/card/card.d.ts")).toContain(`from "react"`)
  })

  it("makes the declarations resolve for a nodenext consumer", () => {
    expect(typecheck()).toContain(2305)

    addRelativeExtensions(join(dir, "types"))

    expect(typecheck()).toEqual([])
  })
})
