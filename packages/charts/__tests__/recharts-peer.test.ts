import { globSync, readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join, resolve } from "node:path"
import ts from "typescript"
import { expect, it } from "vitest"

const root = resolve(__dirname, "..")
const minPkgPath = createRequire(import.meta.url).resolve(
  "recharts-min/package.json",
)
const minPkg = JSON.parse(readFileSync(minPkgPath, "utf8"))

function getRechartsImports() {
  return globSync("src/**/*.{ts,tsx}", { cwd: root }).flatMap((file) => {
    const source = ts.createSourceFile(
      file,
      readFileSync(join(root, file), "utf8"),
      ts.ScriptTarget.Latest,
    )
    return source.statements
      .filter(ts.isImportDeclaration)
      .map((node) => ({
        from: (node.moduleSpecifier as ts.StringLiteral).text,
        bindings: node.importClause?.namedBindings,
      }))
      .filter(({ from }) => /^recharts(\/|$)/.test(from))
      .map(({ from, bindings }) => ({
        from,
        names:
          bindings && ts.isNamedImports(bindings)
            ? bindings.elements.map((el) => (el.propertyName ?? el.name).text)
            : [],
      }))
  })
}

function getRootExports(entry: string) {
  const program = ts.createProgram([entry], { skipLibCheck: true, types: [] })
  const checker = program.getTypeChecker()
  const symbol = checker.getSymbolAtLocation(program.getSourceFile(entry)!)!
  return checker.getExportsOfModule(symbol).map((s) => s.name)
}

it("only imports what the oldest supported recharts exports from its root", () => {
  expect(minPkg.version).toBe("3.0.0")

  const imports = getRechartsImports()
  expect(imports.length).toBeGreaterThan(0)
  expect([...new Set(imports.map((i) => i.from))]).toEqual(["recharts"])

  const exported = getRootExports(join(dirname(minPkgPath), minPkg.types))
  const missing = imports
    .flatMap((i) => i.names)
    .filter((name) => !exported.includes(name))
  expect(missing).toEqual([])
})
