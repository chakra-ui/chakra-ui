import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { describe, expect, test } from "vitest"
import { createProject, runTransform } from "../src/run-transform"
import { upgradeTransforms, v4Transforms } from "../src/transforms"
import { findUpgradePath, getMajor, getTransforms } from "../src/versions"

describe("upgrade paths", () => {
  test("v2 to v4 runs the v3 transforms, then the v4 ones", () => {
    expect(getTransforms({ from: 2, to: 3 })).toEqual(upgradeTransforms)
    expect(getTransforms({ from: 3, to: 4 })).toEqual(v4Transforms)
    expect(getTransforms({ from: 2, to: 4 })).toEqual([
      ...upgradeTransforms,
      ...v4Transforms,
    ])
    expect(v4Transforms).toContain("v4/list-parts")
    expect(upgradeTransforms).not.toContain("v4/list-parts")
  })

  test("reads the major from an installed range", () => {
    expect(getMajor("^2.10.1")).toBe(2)
    expect(getMajor("4")).toBe(4)
    expect(getMajor("workspace:*")).toBeUndefined()
    expect(findUpgradePath(4, 4)).toBeUndefined()
  })

  test("a v2 menu ends up as a v4 menu, also in a dry run", async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "chakra-codemod-"))
    const file = path.join(dir, "app.tsx")
    const source = `import { Menu, MenuButton, MenuList, MenuItem } from "@chakra-ui/react"
export const App = () => (
  <Menu>
    <MenuButton>Open</MenuButton>
    <MenuList>
      <MenuItem>Edit</MenuItem>
    </MenuList>
  </Menu>
)
`
    fs.writeFileSync(file, source)
    try {
      const names = getTransforms({ from: 2, to: 4 }).filter((name) =>
        ["menu", "v4/list-parts"].includes(name),
      )

      const project = createProject(dir)
      const changed: string[] = []
      for (const name of names) {
        const options = { upgrade: true, dry: true, project }
        const result = await runTransform(name, dir, options)
        if (result.changed > 0) changed.push(name)
      }
      expect(changed).toEqual(["menu", "v4/list-parts"])
      expect(fs.readFileSync(file, "utf8")).toBe(source)

      for (const name of names) await runTransform(name, dir, { upgrade: true })
      const output = fs.readFileSync(file, "utf8")
      expect(output).toMatch(
        /<Menu\.Content>\s*<Menu\.List>\s*<Menu\.Item[\s\S]*<\/Menu\.List>\s*<\/Menu\.Content>/,
      )
    } finally {
      fs.rmSync(dir, { recursive: true, force: true })
    }
  })
})
