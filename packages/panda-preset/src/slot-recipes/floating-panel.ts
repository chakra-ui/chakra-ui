import { defineSlotRecipe } from "../def"

export const floatingPanelSlotRecipe = defineSlotRecipe({
  slots: [
    "trigger",
    "positioner",
    "content",
    "header",
    "body",
    "title",
    "resizeTrigger",
    "dragTrigger",
    "stageTrigger",
    "closeTrigger",
    "control",
  ],
  className: "floating-panel",
  base: {
    positioner: {
      "--floating-panel-z-index": "zIndex.popover",
      zIndex: "calc(var(--floating-panel-z-index) + var(--layer-index, 0))",
      "&:has([data-topmost])": {
        "--layer-index": "100",
      },
      "&:has([data-behind])": {
        "--layer-index": "-100",
      },
    },
    content: {
      display: "flex",
      flexDirection: "column",
      bg: "bg.panel",
      borderRadius: "l2",
      boxShadow: "lg",
      overflow: "hidden",
      outline: 0,
      position: "relative",
      _open: {
        animationName: "scale-in, fade-in",
        animationDuration: "moderate",
      },
    },
    dragTrigger: {
      flex: "1",
      display: "flex",
      alignItems: "center",
      gap: "2",
      minW: "0",
    },
    header: {
      display: "flex",
      alignItems: "center",
      gap: "2",
      px: "3",
      py: "2",
      borderBottomWidth: "1px",
      bg: "bg.subtle",
      flex: "none",
    },
    title: {
      fontWeight: "semibold",
      textStyle: "sm",
      flex: "1",
      truncate: true,
    },
    body: {
      flex: "1",
      overflow: "auto",
      p: "3",
      textStyle: "sm",
    },
    resizeTrigger: {
      zIndex: "1",
      "--size": "sizes.2.5",
      '&[data-placement="n"], &[data-placement="s"]': {
        h: "var(--size)",
      },
      '&[data-placement="e"], &[data-placement="w"]': {
        w: "var(--size)",
      },
      '&[data-placement]:is([data-placement="ne"], [data-placement="nw"], [data-placement="se"], [data-placement="sw"])':
        {
          w: "var(--size)",
          h: "var(--size)",
        },
    },
  },
})
