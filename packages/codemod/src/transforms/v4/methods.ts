import { Node } from "ts-morph"
import type { SourceFile } from "ts-morph"
import type { Transform } from "../../transform"

interface Methods {
  renames?: Record<string, string>
  /** Removed methods and values, with what to do instead. */
  removed?: Record<string, string>
  /** Values with a new type or meaning. */
  changed?: Record<string, string>
  /** Methods that only changed for calls with these arguments. */
  calls?: Record<string, { args: RegExp; action: string }>
}

const PREV_TRIGGER = { getPrevTriggerProps: "getPreviousTriggerProps" }

const REMOVE_TRIGGER = {
  getItemDeleteTriggerProps: "getItemRemoveTriggerProps",
}

const PROGRESS: Methods = {
  removed: {
    setValue: "Control `value` from your own state.",
    setToMax: "Control `value` from your own state.",
    setToMin: "Control `value` from your own state.",
  },
}

const POPOVER: Methods = { removed: { portalled: "Remove it." } }

const RADIO: Methods = {
  removed: { getIndicatorProps: "Only `SegmentGroup.Indicator` still has it." },
}

const STEP_VALUE = {
  args: /\bindex\b/,
  action: "Pass the `value` of the step instead of its `index`.",
}

const HIGHLIGHT = "Use `setHighlightedValue`, which takes `null` to clear it."

const COMPONENTS: Record<string, Methods> = {
  ActionBar: POPOVER,
  Avatar: { removed: { setSrc: "Set `src` on `Avatar.Image`." } },
  Carousel: {
    renames: {
      canScrollPrev: "canScrollPrevious",
      scrollPrev: "scrollPrevious",
      ...PREV_TRIGGER,
    },
    removed: { getItemGroupProps: "Render `Carousel.Viewport`." },
  },
  Combobox: {
    renames: { setHighlightValue: "setHighlightedValue" },
    removed: { clearHighlightValue: HIGHLIGHT },
  },
  DatePicker: { renames: { goToPrev: "goToPrevious", ...PREV_TRIGGER } },
  FileUpload: { renames: { deleteFile: "removeFile", ...REMOVE_TRIGGER } },
  Listbox: {
    renames: { highlightValue: "setHighlightedValue" },
    removed: { clearHighlightedValue: HIGHLIGHT },
  },
  Marquee: { renames: { resume: "play", togglePause: "togglePlaying" } },
  NavigationMenu: {
    renames: { isViewportRendered: "hasViewport" },
  },
  NumberInput: {
    changed: {
      value:
        "It is now a number, or `null` when empty. Use `formattedValue` for the text.",
    },
    removed: { valueAsNumber: "Use `value`, which is a number or `null`." },
  },
  Pagination: {
    renames: { goToPrevPage: "goToPreviousPage", ...PREV_TRIGGER },
  },
  PinInput: { removed: { setValueAtIndex: "Use `setValue`." } },
  Popover: POPOVER,
  Progress: PROGRESS,
  ProgressCircle: PROGRESS,
  RadioCard: RADIO,
  RadioGroup: RADIO,
  SegmentGroup: {
    removed: { getIndicatorProps: "Render `SegmentGroup.Indicator`." },
  },
  Select: {
    renames: { setHighlightValue: "setHighlightedValue" },
    removed: { clearHighlightValue: HIGHLIGHT },
  },
  Steps: {
    renames: {
      hasPrevStep: "hasPreviousStep",
      goToPrevStep: "goToPreviousStep",
      isCompleted: "complete",
      ...PREV_TRIGGER,
    },
    removed: {
      setStep: "Use `setValue` with the `value` of the step.",
      isStepValid: "Read `invalid` from `getItemState({ value })`.",
      isStepSkippable: "Read `optional` from `getItemState({ value })`.",
    },
    changed: {
      value:
        "It is now the `value` of the current step. Use `index` for its position.",
    },
    calls: {
      getItemState: STEP_VALUE,
      getItemProps: STEP_VALUE,
      getTriggerProps: STEP_VALUE,
      getContentProps: STEP_VALUE,
      getIndicatorProps: STEP_VALUE,
      getSeparatorProps: STEP_VALUE,
    },
  },
  Tabs: { renames: { selectPrev: "selectPrevious" } },
  TagsInput: {
    renames: { atMax: "isAtMax", ...REMOVE_TRIGGER },
    calls: {
      clearValue: {
        args: /./,
        action:
          "It now removes every tag. Use `removeValue` with the tag's value to remove one.",
      },
    },
    removed: {
      setValueAtIndex: "Use `setValue`.",
      clearInputValue: 'Use `setInputValue("")`.',
    },
  },
  Tour: { renames: { hasPrevStep: "hasPreviousStep", prev: "previous" } },
}

function getImports(sourceFile: SourceFile) {
  const imports = new Map<string, string>()
  for (const decl of sourceFile.getImportDeclarations()) {
    if (!/^@chakra-ui\/react(\/|$)/.test(decl.getModuleSpecifierValue()))
      continue
    for (const named of decl.getNamedImports()) {
      imports.set(
        named.getAliasNode()?.getText() ?? named.getName(),
        named.getName(),
      )
    }
  }
  return imports
}

const transform: Transform = (sourceFile, ctx) => {
  const imports = getImports(sourceFile)
  if (imports.size === 0) return

  const check = (
    component: string,
    name: string,
    node: Node,
    rename: (to: string) => void,
  ) => {
    const { renames, removed, changed, calls } = COMPONENTS[component]
    const warn = (verb: string, action: string) =>
      ctx.report({
        level: "warn",
        line: node.getStartLineNumber(),
        message: `\`${name}\` ${verb} ${component}.`,
        action,
      })

    if (renames && Object.hasOwn(renames, name)) return rename(renames[name])
    if (removed && Object.hasOwn(removed, name))
      return warn("was removed from", removed[name])
    if (changed && Object.hasOwn(changed, name))
      return warn("changed in", changed[name])
    if (!calls || !Object.hasOwn(calls, name)) return
    const call = node.getParent()
    if (!Node.isCallExpression(call) || call.getExpression() !== node) return
    const args = call.getArguments().map((arg) => arg.getText())
    if (calls[name].args.test(args.join()))
      warn("changed in", calls[name].action)
  }

  /** Follows an expression that holds the API of a component. */
  const follow = (component: string, expression: Node) => {
    let node = expression
    let parent = node.getParent()
    while (
      Node.isNonNullExpression(parent) ||
      Node.isParenthesizedExpression(parent)
    ) {
      node = parent
      parent = node.getParent()
    }

    if (Node.isVariableDeclaration(parent) && parent.getInitializer() === node)
      migrate(component, parent.getNameNode())

    if (Node.isPropertyAccessExpression(parent)) {
      const name = parent.getNameNode()
      check(component, name.getText(), parent, (to) => name.replaceWithText(to))
    }

    if (
      Node.isElementAccessExpression(parent) &&
      parent.getExpression() === node
    ) {
      const key = parent.getArgumentExpression()
      if (Node.isStringLiteral(key))
        check(component, key.getLiteralValue(), parent, (to) =>
          key.setLiteralValue(to),
        )
    }
  }

  const getReferences = (name: Node) =>
    Node.isIdentifier(name)
      ? name
          .findReferencesAsNodes()
          .filter((ref) => ref !== name && ref.getSourceFile() === sourceFile)
      : []

  const migrate = (component: string, binding: Node | undefined) => {
    if (Node.isIdentifier(binding)) {
      for (const ref of getReferences(binding)) follow(component, ref)
      return
    }
    if (!Node.isObjectBindingPattern(binding)) return

    for (const element of binding.getElements()) {
      const key = element.getPropertyNameNode()
      const local = element.getNameNode()
      if (element.getDotDotDotToken()) {
        migrate(component, local)
        continue
      }
      const name = (key ?? local).getText()
      if (COMPONENTS[component].calls?.[name]) {
        for (const ref of getReferences(local))
          check(component, name, ref, () => {})
        continue
      }
      check(component, name, element, (to) => {
        if (key) key.replaceWithText(to)
        else local.replaceWithText(`${to}: ${local.getText()}`)
      })
    }
  }

  for (const node of sourceFile.getDescendants()) {
    if (node.wasForgotten()) continue

    if (Node.isCallExpression(node)) {
      const hook = imports.get(node.getExpression().getText())
      const component = hook?.match(/^use(\w+?)(Context)?$/)?.[1] ?? ""
      if (Object.hasOwn(COMPONENTS, component)) follow(component, node)
      continue
    }

    if (!Node.isJsxElement(node)) continue
    const [local, ...parts] = node
      .getOpeningElement()
      .getTagNameNode()
      .getText()
      .split(".")
    const tag = `${imports.get(local)}${parts.join("")}`
    const component = tag.replace(/Context$/, "")
    if (tag === component || !Object.hasOwn(COMPONENTS, component)) continue
    for (const child of node.getJsxChildren()) {
      const render = Node.isJsxExpression(child)
        ? child.getExpression()
        : undefined
      if (Node.isArrowFunction(render) || Node.isFunctionExpression(render))
        migrate(component, render.getParameters()[0]?.getNameNode())
    }
  }
}

export default transform
