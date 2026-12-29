import { defineSlotRecipe } from "../def"

export const treeViewSlotRecipe = defineSlotRecipe({
  slots: [
    "cell",
    "indentGuide",
    "label",
    "node",
    "nodeCheckbox",
    "nodeExpandTrigger",
    "nodeGroup",
    "nodeGroupContent",
    "nodeIndicator",
    "nodeRenameInput",
    "nodeText",
    "root",
    "tree",
  ],
  className: "tree-view",
  base: {
    root: {
      width: "full",
      display: "flex",
      flexDirection: "column",
      gap: "2",
    },
    tree: {
      display: "flex",
      flexDirection: "column",
      "--tree-item-gap": "spacing.2",
      "--tree-indentation":
        "calc(var(--tree-indent-size) + var(--tree-icon-size) * 0.5)",
      _icon: {
        boxSize: "var(--tree-icon-size)",
      },
    },
    label: {
      fontWeight: "medium",
      textStyle: "sm",
    },
    cell: {
      display: "flex",
      alignItems: "center",
      gap: "var(--tree-item-gap)",
      minW: "0",
      flex: "1",
    },
    nodeGroup: {
      position: "relative",
    },
    nodeGroupContent: {
      position: "relative",
    },
    indentGuide: {
      height: "100%",
      width: "1px",
      bg: "border",
      position: "absolute",
      "--tree-depth": "calc(var(--depth) - 1)",
      "--tree-indentation-offset":
        "calc(var(--tree-indentation) * var(--tree-depth))",
      "--tree-offset":
        "calc(var(--tree-padding-inline) + var(--tree-indentation-offset))",
      insetInlineStart:
        "calc(var(--tree-offset) + var(--tree-icon-size) * 0.5)",
      zIndex: "1",
    },
    nodeIndicator: {
      "&[data-type=expanded]": {
        color: "fg.muted",
        transformOrigin: "center",
        transitionDuration: "normal",
        transitionProperty: "transform",
        transitionTimingFunction: "default",
        _open: {
          transform: "rotate(90deg)",
        },
      },
    },
    nodeExpandTrigger: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
    },
    node: {
      display: "flex",
      alignItems: "center",
      gap: "var(--tree-item-gap)",
      rounded: "l2",
      userSelect: "none",
      position: "relative",
      "--tree-depth": "calc(var(--depth) - 1)",
      "--tree-indentation-offset":
        "calc(var(--tree-indentation) * var(--tree-depth))",
      "--tree-offset":
        "calc(var(--tree-padding-inline) + var(--tree-indentation-offset))",
      ps: "var(--tree-offset)",
      pe: "var(--tree-padding-inline)",
      py: "var(--tree-padding-block)",
      focusVisibleRing: "inside",
      focusRingColor: "border.emphasized",
      focusRingWidth: "2px",
      "&:hover, &:focus-visible": {
        bg: "bg.muted",
      },
      _disabled: {
        layerStyle: "disabled",
      },
    },
    nodeText: {
      flex: "1",
    },
    nodeCheckbox: {
      display: "inline-flex",
    },
  },
  variants: {
    size: {
      md: {
        tree: {
          textStyle: "sm",
          "--tree-indent-size": "spacing.4",
          "--tree-icon-size": "spacing.4",
          "--tree-padding-inline": "spacing.3",
          "--tree-padding-block": "spacing.1.5",
        },
      },
      sm: {
        tree: {
          textStyle: "sm",
          "--tree-indent-size": "spacing.4",
          "--tree-icon-size": "spacing.3",
          "--tree-padding-inline": "spacing.3",
          "--tree-padding-block": "spacing.1",
        },
      },
      xs: {
        tree: {
          textStyle: "xs",
          "--tree-indent-size": "spacing.4",
          "--tree-icon-size": "spacing.3",
          "--tree-padding-inline": "spacing.2",
          "--tree-padding-block": "spacing.1",
        },
      },
    },
    variant: {
      subtle: {
        node: {
          _selected: {
            bg: "colorPalette.subtle",
            color: "colorPalette.fg",
          },
        },
      },
      solid: {
        node: {
          _selected: {
            layerStyle: "fill.solid",
          },
        },
      },
    },
    animateContent: {
      true: {
        nodeGroupContent: {
          _open: {
            animationName: "expand-height, fade-in",
            animationDuration: "moderate",
          },
          _closed: {
            animationName: "collapse-height, fade-out",
            animationDuration: "moderate",
          },
        },
      },
    },
  },
  defaultVariants: {
    size: "md",
    variant: "subtle",
  },
})
