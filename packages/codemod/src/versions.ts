import semver from "semver"
import { transforms, upgradeTransforms, v4Transforms } from "./transforms.js"

export interface UpgradePath {
  from: number
  to: number
}

export const upgradePaths: UpgradePath[] = [
  { from: 2, to: 3 },
  { from: 3, to: 4 },
  { from: 2, to: 4 },
]

const STEPS: Record<number, string[]> = {
  3: upgradeTransforms,
  4: v4Transforms,
}

/** Every step between the two versions, so v2 to v4 runs v2 to v3 first. */
export function getTransforms({ from, to }: UpgradePath): string[] {
  return Object.keys(STEPS)
    .map(Number)
    .filter((version) => version > from && version <= to)
    .flatMap((version) => STEPS[version])
    .filter((name) => transforms[name])
}

export function getMajor(range: string | undefined): number | undefined {
  return range ? semver.coerce(range)?.major : undefined
}

export function findUpgradePath(
  from: number | undefined,
  to: number | undefined,
): UpgradePath | undefined {
  return upgradePaths.find((path) => path.from === from && path.to === to)
}
