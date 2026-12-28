import * as p from "@clack/prompts"
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { SnippetCommand } from "../src/commands/snippet"

const { registry } = vi.hoisted(() => {
  const snippet = (id: string, fileDependencies: string[] = []) => ({
    type: "composition",
    id,
    file: { name: `${id}.tsx`, content: `export const id = "${id}"\n` },
    component: id,
    npmDependencies: [],
    fileDependencies,
  })

  return {
    registry: [
      snippet("close-button"),
      snippet("dialog", ["compositions/ui/close-button"]),
      snippet("link-button"),
      snippet("pagination", ["./link-button"]),
    ],
  }
})

vi.mock("../src/utils/fetch", () => ({
  fetchCompositions: async () =>
    registry.map((item) => ({ ...item, file: item.file.name })),
  fetchComposition: async (id: string) =>
    structuredClone(registry.find((item) => item.id === id.replace("./", ""))),
}))

// Loads esbuild, which does not run in jsdom
vi.mock("../src/utils/io", () => ({ ensureDir: vi.fn() }))

vi.mock("@clack/prompts", () => ({
  log: { info: vi.fn(), warn: vi.fn(), error: vi.fn() },
  outro: vi.fn(),
  spinner: () => ({ start: vi.fn(), stop: vi.fn(), message: vi.fn() }),
}))

const custom = "// customized\n"

describe("snippet add", () => {
  let outdir: string

  beforeEach(() => {
    vi.clearAllMocks()
    outdir = mkdtempSync(join(tmpdir(), "chakra-cli-snippet-test-"))
  })

  afterEach(() => {
    rmSync(outdir, { recursive: true, force: true })
  })

  const read = (file: string) => readFileSync(join(outdir, file), "utf-8")
  const customize = (file: string) => writeFileSync(join(outdir, file), custom)

  const add = (...args: string[]) =>
    SnippetCommand.parseAsync(["add", ...args, "--outdir", outdir], {
      from: "user",
    })

  it("writes the file dependencies of a snippet", async () => {
    await add("dialog", "--tsx")

    expect(read("dialog.tsx")).toContain("dialog")
    expect(read("close-button.tsx")).toContain("close-button")
    expect(p.log.warn).not.toHaveBeenCalled()
  })

  it("keeps existing file dependencies", async () => {
    customize("close-button.tsx")
    await add("dialog", "--tsx")

    expect(read("close-button.tsx")).toBe(custom)
    expect(read("dialog.tsx")).toContain("dialog")
    expect(p.log.warn).toHaveBeenCalledWith(
      expect.stringContaining("Skipping 1 file(s)"),
    )
  })

  it("keeps existing file dependencies in JavaScript projects", async () => {
    customize("close-button.jsx")
    await add("dialog")

    expect(read("close-button.jsx")).toBe(custom)
    expect(read("dialog.jsx")).toContain("dialog")
  })

  it("keeps existing file dependencies with a relative id", async () => {
    customize("link-button.tsx")
    await add("pagination", "--tsx")

    expect(read("link-button.tsx")).toBe(custom)
  })

  it("counts a file once when it is also a selected snippet", async () => {
    customize("close-button.tsx")
    await add("dialog", "close-button", "--tsx")

    expect(read("close-button.tsx")).toBe(custom)
    expect(p.log.warn).toHaveBeenCalledWith(
      expect.stringContaining("Skipping 1 file(s)"),
    )
  })

  it("overwrites existing file dependencies with --force", async () => {
    customize("close-button.tsx")
    await add("dialog", "--tsx", "--force")

    expect(read("close-button.tsx")).toContain("close-button")
    expect(p.log.warn).not.toHaveBeenCalled()
  })
})
