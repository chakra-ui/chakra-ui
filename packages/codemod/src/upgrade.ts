import * as p from "@clack/prompts"
import { spawn } from "child_process"
import fs from "fs"
import { type Agent, resolveCommand } from "package-manager-detector"
import path from "path"
import picocolors from "picocolors"
import semver from "semver"
import { createProject, runTransform } from "./run-transform.js"
import type { ReExportLocation } from "./run-transform.js"
import type { Diagnostic } from "./transform.js"
import { transforms } from "./transforms.js"
import { getProjectInfo } from "./utils/get-project-info.js"
import { isGitClean } from "./utils/git.js"
import { isPackageUsed } from "./utils/is-package-used.js"
import { getAgent } from "./utils/package-manager.js"
import {
  type UpgradePath,
  findUpgradePath,
  getMajor,
  getTransforms,
  upgradePaths,
} from "./versions.js"

interface UpgradeOptions {
  dry?: boolean
  dryRun?: boolean
  failOnWarn?: boolean
  transform?: string[]
  from?: string
  crossFile?: boolean
}

process.once("SIGINT", () => {
  p.cancel("Upgrade cancelled.")
  process.exit(0)
})

function abort(message = "Upgrade cancelled.") {
  p.cancel(message)
  process.exit(0)
}

export async function upgrade(
  revision: string = "latest",
  options: UpgradeOptions = {},
) {
  const { failOnWarn = false } = options
  const dry = Boolean(options.dry || options.dryRun)
  const transformFilter = options.transform?.filter((name) => {
    if (transforms[name]) return true
    p.log.warn(picocolors.yellow(`Unknown transform "${name}" — skipping.`))
    return false
  })

  p.intro(picocolors.bgCyan(picocolors.black(" ✨ Chakra UI ")))

  const upgradePath = await getUpgradePath(revision, options.from)
  if (!upgradePath) return abort()

  if (revision === "latest") {
    revision = `^${upgradePath.to}.0.0`
  }

  section("Preflight Checks")

  const nodeVersion = process.version
  if (!semver.satisfies(nodeVersion, ">=20.0.0")) {
    p.cancel(picocolors.red(`Node.js 20+ required (current: ${nodeVersion})`))
    process.exit(1)
  }

  if (!dry && !(await isGitClean())) {
    const proceed = await p.confirm({
      message: "Git tree is dirty. Continue?",
      initialValue: false,
    })

    if (p.isCancel(proceed)) {
      return abort()
    }

    if (!proceed) {
      return abort()
    }
  }

  const agent = await getAgent()
  p.log.success(`Using package manager: ${agent}`)

  section("Dependency Analysis")

  const packagesToInstall = [
    `@chakra-ui/react@${revision}`,
    "@emotion/react@^11",
  ]

  const removalCandidates = [
    "@emotion/styled",
    "framer-motion",
    "@chakra-ui/icons",
  ]

  let packagesToRemove: string[] = []

  if (fs.existsSync("package.json")) {
    const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"))
    const deps = { ...pkg.dependencies, ...pkg.devDependencies }
    const installed = removalCandidates.filter((name) => deps[name])

    const unused = await Promise.all(
      installed.map(async (name) =>
        (await isPackageUsed(name, process.cwd())) ? null : name,
      ),
    )

    packagesToRemove = unused.filter(Boolean) as string[]
  }

  p.log.info(`Packages to install: ${packagesToInstall.join(", ")}`)
  if (packagesToRemove.length > 0) {
    p.log.info(`Packages to remove: ${packagesToRemove.join(", ")}`)
  }

  const proceedChanges = await p.confirm({
    message: "Proceed with these changes?",
  })

  if (p.isCancel(proceedChanges)) {
    return abort()
  }

  if (!proceedChanges) {
    return abort()
  }

  section("Applying Dependency Changes")

  if (!dry) {
    const s = p.spinner()
    s.start("Updating packages...")

    try {
      if (packagesToRemove.length > 0) {
        await runResolved(agent, "uninstall", packagesToRemove)
      }

      await runResolved(agent, "add", packagesToInstall)

      s.stop("Dependencies updated")
    } catch (err) {
      s.stop(picocolors.red("Failed to update dependencies"))
      p.log.error(err instanceof Error ? err.message : String(err))
      return abort()
    }
  } else {
    p.log.info("[dry-run] Skipping package installation/removal")
  }

  const isFromV2 = upgradePath.from === 2
  if (isFromV2) section("Component Snippets")

  const installSnippets =
    isFromV2 &&
    (await p.confirm({
      message: "Install Chakra component snippets?",
      initialValue: true,
    }))

  if (p.isCancel(installSnippets)) {
    return abort()
  }

  if (installSnippets && !dry) {
    const s = p.spinner()
    s.start("Installing snippets...")

    try {
      await runResolved(agent, "execute", ["@chakra-ui/cli", "snippet", "add"])
      s.stop("Snippets installed")
    } catch (err) {
      s.stop("Snippet installation failed")
    }
  }

  section("Code Transforms")

  let crossFile = options.crossFile ?? false
  if (options.crossFile === undefined) {
    const ans = await p.confirm({
      message:
        "Resolve components imported through barrels/re-exports? Scans cross-file imports across your project — slower, but migrates props on re-exported components.",
      initialValue: false,
    })
    if (p.isCancel(ans)) return abort()
    crossFile = ans
  }

  let transformsToRun: string[] = []

  if (transformFilter) {
    if (transformFilter.length === 0) {
      return abort("No valid transforms selected. Upgrade cancelled.")
    }
    transformsToRun = transformFilter
    p.log.info(`Running ${transformFilter.length} selected transform(s).`)
  } else {
    const preset = await p.select({
      message: "Upgrade depth:",
      options: [
        { label: "Full migration (recommended)", value: "full" },
        { label: "Custom (select transforms manually)", value: "custom" },
      ],
    })

    if (p.isCancel(preset)) {
      return abort()
    }

    if (preset === "full") {
      transformsToRun = getTransforms(upgradePath)
    } else {
      const customSelection = await p.multiselect({
        message: "Choose the transforms to run:",
        options: getTransforms(upgradePath).map((name, i) => ({
          label: `${(i + 1).toString().padStart(2, "0")}-${name}`,
          value: name,
        })),
      })

      if (p.isCancel(customSelection)) {
        return abort()
      }

      if (customSelection.length === 0) {
        return abort("No transforms selected. Upgrade cancelled.")
      }

      transformsToRun = customSelection
    }
  }

  if (transformsToRun.length > 0) {
    const s = p.spinner()
    s.start(`Running ${transformsToRun.length} transforms...`)

    const { componentsDir } = getProjectInfo(process.cwd())

    const project = dry ? createProject(process.cwd()) : undefined

    const byFile = new Map<string, Set<string>>()
    const errorsByFile = new Map<string, Set<string>>()
    const diagnostics: Diagnostic[] = []
    const reExports = new Map<string, ReExportLocation>()
    let failed = 0

    const add = (map: Map<string, Set<string>>, file: string, name: string) => {
      if (!map.has(file)) map.set(file, new Set())
      map.get(file)!.add(name)
    }

    for (const name of transformsToRun) {
      s.message(`Transforming: ${name}`)
      try {
        const res = await runTransform(name, process.cwd(), {
          dry,
          upgrade: true,
          crossFile,
          ignorePattern: ["node_modules", componentsDir],
          project,
        })
        res.files.forEach((f) => add(byFile, f, name))
        res.errorFiles.forEach((f) => add(errorsByFile, f, name))
        diagnostics.push(...res.diagnostics)
        for (const r of res.reExports) {
          reExports.set(`${r.file}:${r.line}:${r.name}`, r)
        }
      } catch (err) {
        failed++
        const msg = err instanceof Error ? err.message : String(err)
        p.log.error(`Failed transform ${name}: ${msg}`)
      }
    }

    s.stop(
      dry
        ? "Dry run complete — no files were changed"
        : "All transforms completed",
    )

    reportChanges(byFile, errorsByFile, dry, failed)
    reportReExports([...reExports.values()])
    reportDiagnostics(diagnostics)

    if (failOnWarn && diagnostics.length > 0) {
      process.exitCode = 1
    }
  }

  if (dry) {
    p.outro(
      picocolors.green(
        "Dry run done. To see exact changes, run the upgrade on a clean branch and use `git diff`.",
      ),
    )
  } else {
    p.outro(
      picocolors.green(
        "🎉 Upgrade complete! Review the diff and run your tests.",
      ),
    )
  }
}

async function getUpgradePath(
  revision: string,
  from?: string,
): Promise<UpgradePath | undefined> {
  const installed = getMajor(from ?? getInstalledRange())
  const target = revision === "latest" ? undefined : getMajor(revision)

  const known = findUpgradePath(installed, target)
  if (known) return known

  const answer = await p.select({
    message: "Which upgrade do you want to run?",
    initialValue:
      upgradePaths.find((path) => path.from === installed) ?? upgradePaths[0],
    options: upgradePaths.map((path) => ({
      value: path,
      label: `v${path.from} to v${path.to}`,
      hint:
        path.to - path.from > 1
          ? "runs each version's codemods in order"
          : undefined,
    })),
  })
  return p.isCancel(answer) ? undefined : answer
}

function getInstalledRange(): string | undefined {
  if (!fs.existsSync("package.json")) return
  const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"))
  return { ...pkg.devDependencies, ...pkg.dependencies }["@chakra-ui/react"]
}

async function runResolved(
  agent: Agent,
  command: "add" | "uninstall" | "execute",
  args: string[],
) {
  const resolved = resolveCommand(agent, command, args)
  if (!resolved) {
    throw new Error(
      `Cannot resolve "${command}" for package manager "${agent}"`,
    )
  }
  await runCommand(`${resolved.command} ${resolved.args.join(" ")}`, true)
}

async function runCommand(cmd: string, silent = false) {
  return new Promise<void>((resolve, reject) => {
    const child = spawn(cmd, {
      shell: true,
      stdio: silent ? ["ignore", "ignore", "pipe"] : "inherit",
      env: process.env,
    })

    let stderr = ""
    child.stderr?.on("data", (data) => {
      stderr += data.toString()
    })

    child.on("close", (code) => {
      if (code === 0) resolve()
      else reject(new Error(stderr || `Failed with code ${code}`))
    })
  })
}

function section(title: string) {
  p.log.message(`\n${picocolors.bold(picocolors.cyan(`▸ ${title}`))}`)
}

const INLINE_THRESHOLD = 25

function humanize(name: string): string {
  const isComponent = transforms[name]?.path
    .split(path.sep)
    .includes("components")
  if (isComponent) {
    return name
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join("")
  }
  return name.replace(/[-/]/g, " ")
}

function labelsFor(names: Set<string>): string {
  return [...new Set([...names].map(humanize))].sort().join(", ")
}

function reportChanges(
  byFile: Map<string, Set<string>>,
  errorsByFile: Map<string, Set<string>>,
  dry: boolean,
  failed: number,
) {
  if (byFile.size === 0 && errorsByFile.size === 0) {
    if (failed === 0) p.log.info("No files matched any transform.")
    return
  }

  const verb = dry ? "would change" : "changed"
  const entries = [...byFile.entries()].sort(([a], [b]) => a.localeCompare(b))

  if (entries.length > 0) {
    if (entries.length > INLINE_THRESHOLD) {
      const reportPath = writeReport(entries, errorsByFile, dry)
      p.note(
        `${entries.length} files ${verb}.\nFull breakdown: ${picocolors.cyan(reportPath)}`,
        dry ? "Preview" : "Summary",
      )
    } else {
      const body = entries
        .map(
          ([file, names]) =>
            `${picocolors.cyan(file)}\n  ${picocolors.dim(labelsFor(names))}`,
        )
        .join("\n")
      p.note(body, `Files that ${verb} (${entries.length})`)
    }
  }

  if (errorsByFile.size > 0) {
    const body = [...errorsByFile.entries()]
      .map(([file, names]) => `${file} (${labelsFor(names)})`)
      .join("\n")
    p.note(
      picocolors.yellow(body),
      `${errorsByFile.size} file(s) need manual attention`,
    )
  }
}

export function dedupeDiagnostics(diagnostics: Diagnostic[]): Diagnostic[] {
  const seen = new Set<string>()
  const out: Diagnostic[] = []
  for (const d of diagnostics) {
    const key = `${d.file}::${d.line ?? ""}::${d.message}`
    if (seen.has(key)) continue
    seen.add(key)
    out.push(d)
  }
  return out
}

function reportReExports(reExports: ReExportLocation[]) {
  if (reExports.length === 0) return
  const body = reExports
    .sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line)
    .map(
      (r) =>
        `${picocolors.cyan(`${r.file}:${r.line}`)}  ${r.name} ${picocolors.dim(`(via ${r.from})`)}`,
    )
    .join("\n")
  p.note(body, `Cross-file re-exports resolved (${reExports.length})`)
}

function reportDiagnostics(diagnostics: Diagnostic[]) {
  const unique = dedupeDiagnostics(diagnostics)
  if (unique.length === 0) return
  const body = unique
    .map((d) => {
      const loc = path.relative(process.cwd(), d.file)
      const where = d.line ? `${loc}:${d.line}` : loc
      const action = d.action ? `\n  → ${d.action}` : ""
      return `${where}\n  ${d.message}${action}`
    })
    .join("\n\n")
  p.note(picocolors.yellow(body), `Manual follow-ups (${unique.length})`)
}

function writeReport(
  entries: [string, Set<string>][],
  errorsByFile: Map<string, Set<string>>,
  dry: boolean,
): string {
  const verb = dry ? "would change" : "changed"
  const lines = [
    `# Chakra UI v3 upgrade${dry ? " (dry run)" : ""}`,
    "",
    `${entries.length} files ${verb}.`,
    "",
    "## Files",
    "",
  ]

  for (const [file, names] of entries) {
    lines.push(`- \`${file}\` — ${labelsFor(names)}`)
  }
  lines.push("")

  if (errorsByFile.size > 0) {
    lines.push("## Needs manual attention", "")
    for (const [file, names] of errorsByFile) {
      lines.push(`- \`${file}\` — ${labelsFor(names)}`)
    }
    lines.push("")
  }

  const reportPath = path.join(process.cwd(), "chakra-codemod-report.md")
  fs.writeFileSync(reportPath, lines.join("\n"))
  return path.relative(process.cwd(), reportPath)
}
