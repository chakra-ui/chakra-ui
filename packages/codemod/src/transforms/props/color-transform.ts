import { Node, SyntaxKind } from "ts-morph"
import type { ObjectLiteralExpression } from "ts-morph"
import type { Transform } from "../../transform"

const SHADE_KEY = /^(50|[1-9]00|950)$/
const THEME_FUNCTIONS = ["extendTheme", "createSystem", "defineConfig"]

function keyName(node: Node): string {
  if (Node.isIdentifier(node)) return node.getText()
  if (Node.isStringLiteral(node)) return node.getLiteralValue()
  if (Node.isNumericLiteral(node)) return node.getText()
  return ""
}

function getKeys(obj: ObjectLiteralExpression): string[] {
  return obj
    .getProperties()
    .filter(Node.isPropertyAssignment)
    .map((p) => keyName(p.getNameNode()))
}

/** Whether the object is or contains a palette, like `{ brand: { 500: ... } }`. */
function hasPalette(obj: ObjectLiteralExpression): boolean {
  if (getKeys(obj).some((key) => SHADE_KEY.test(key))) return true
  return obj
    .getProperties()
    .filter(Node.isPropertyAssignment)
    .map((p) => p.getInitializer())
    .some((init) => Node.isObjectLiteralExpression(init) && hasPalette(init))
}

/** Whether the object is a `colors` variable or the `colors` of a theme. */
function isColors(obj: ObjectLiteralExpression): boolean {
  let node: Node = obj.getParentOrThrow()
  while (Node.isAsExpression(node) || Node.isSatisfiesExpression(node)) {
    node = node.getParentOrThrow()
  }

  if (Node.isVariableDeclaration(node)) return node.getName() === "colors"
  if (!Node.isPropertyAssignment(node)) return false
  return (
    keyName(node.getNameNode()) === "colors" &&
    node
      .getAncestors()
      .some(
        (ancestor) =>
          Node.isCallExpression(ancestor) &&
          THEME_FUNCTIONS.includes(ancestor.getExpression().getText()),
      )
  )
}

function wrapColorValues(obj: ObjectLiteralExpression) {
  const props = obj.getProperties()
  // Edit later-in-file nodes first to avoid stale-node errors.
  for (let i = props.length - 1; i >= 0; i--) {
    const prop = props[i]
    if (!Node.isPropertyAssignment(prop)) continue
    const init = prop.getInitializer()
    if (!init) continue
    if (Node.isObjectLiteralExpression(init)) {
      // Already wrapped, e.g. by the theme-tokens transform
      if (init.getProperty("value")) continue
      wrapColorValues(init)
    } else {
      prop.setInitializer(`{ value: ${init.getText()} }`)
    }
  }

  const keys = getKeys(obj)

  if (keys.includes("50") && keys.includes("900") && !keys.includes("950")) {
    obj.addPropertyAssignment({
      name: "'950'",
      initializer: "{ value: '#09090b' }",
    })
  }
}

const transform: Transform = (sourceFile) => {
  const colors = sourceFile
    .getDescendantsOfKind(SyntaxKind.ObjectLiteralExpression)
    .filter((obj) => isColors(obj) && hasPalette(obj))

  for (const obj of colors) {
    wrapColorValues(obj)
  }
}

export default transform
