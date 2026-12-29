import { defineSlotRecipe } from "../def"

export const navigationMenuSlotRecipe = defineSlotRecipe({
  className: "navigation-menu",
  slots: [
    "root",
    "viewportPositioner",
    "viewport",
    "trigger",
    "content",
    "list",
    "item",
    "link",
    "indicator",
    "itemIndicator",
    "arrow",
    "triggerIndicator",
  ],
  base: {
    root: {
      "--navigation-menu-bg": "colors.bg.panel",
      "--navigation-menu-z-index": "zIndex.dropdown",
      "--navigation-menu-gap": "spacing.2",
      position: "relative",
      width: "max-content",
    },
    list: {
      display: "flex",
      alignItems: "center",
      gap: "1",
      listStyle: "none",
      _vertical: {
        flexDirection: "column",
        alignItems: "stretch",
      },
    },
    item: {
      position: "static",
    },
    trigger: {
      display: "flex",
      alignItems: "center",
      gap: "1",
      fontWeight: "medium",
      whiteSpace: "nowrap",
      userSelect: "none",
      borderRadius: "l2",
      color: "fg",
      cursor: "button",
      outline: "0",
      transitionProperty: "common",
      transitionDuration: "moderate",
      focusVisibleRing: "inside",
      _vertical: {
        width: "full",
      },
      _disabled: {
        layerStyle: "disabled",
      },
    },
    triggerIndicator: {
      display: "inline-flex",
      ms: "auto",
      transition: "rotate 0.2s",
      _icon: {
        width: "1em",
        height: "1em",
      },
      _horizontal: {
        _open: {
          rotate: "180deg",
        },
      },
      _vertical: {
        rotate: "-90deg",
        _open: {
          rotate: "0deg",
        },
      },
    },
    link: {
      display: "flex",
      alignItems: "center",
      gap: "2",
      fontWeight: "medium",
      borderRadius: "l2",
      color: "fg",
      textDecoration: "none",
      outline: "0",
      transitionProperty: "common",
      transitionDuration: "moderate",
      focusVisibleRing: "inside",
      _disabled: {
        layerStyle: "disabled",
      },
    },
    content: {
      bg: "var(--navigation-menu-bg)",
      borderRadius: "l3",
      boxShadow: "lg",
      outline: "0",
      p: "3",
      textStyle: "sm",
      position: "absolute",
      width: "max-content",
      top: "calc(100% + var(--navigation-menu-gap))",
      insetStart: "0",
      zIndex: "calc(var(--navigation-menu-z-index) + var(--layer-index, 0))",
      _open: {
        animationStyle: "slide-fade-in",
        animationDuration: "fast",
      },
      _closed: {
        animationStyle: "slide-fade-out",
        animationDuration: "faster",
      },
      "&[data-viewport]": {
        top: "0",
        bg: "transparent",
        boxShadow: "none",
        borderRadius: "0",
        animationDuration: "moderate",
        animationTimingFunction: "ease-out",
      },
      "&[data-activation-direction]": {
        "--slide-from-left-distance": "sizes.12",
        "--slide-from-right-distance": "sizes.12",
        "--slide-to-left-distance": "sizes.12",
        "--slide-to-right-distance": "sizes.12",
        "--slide-from-top-distance": "sizes.8",
        "--slide-from-bottom-distance": "sizes.8",
        "--slide-to-top-distance": "sizes.8",
        "--slide-to-bottom-distance": "sizes.8",
      },
      "&[data-activation-direction=right]": {
        _open: {
          animationName: "fade-in, slide-from-right",
        },
        _closed: {
          animationName: "fade-out, slide-to-left",
        },
      },
      "&[data-activation-direction=left]": {
        _open: {
          animationName: "fade-in, slide-from-left",
        },
        _closed: {
          animationName: "fade-out, slide-to-right",
        },
      },
      "&[data-activation-direction=down]": {
        _open: {
          animationName: "fade-in, slide-from-bottom",
        },
        _closed: {
          animationName: "fade-out, slide-to-top",
        },
      },
      "&[data-activation-direction=up]": {
        _open: {
          animationName: "fade-in, slide-from-top",
        },
        _closed: {
          animationName: "fade-out, slide-to-bottom",
        },
      },
    },
    viewportPositioner: {
      zIndex: "calc(var(--navigation-menu-z-index) + var(--layer-index, 0))",
      transitionProperty: "transform",
      transitionDuration: "moderate",
      transitionTimingFunction: "ease-out",
      "&[data-instant]": {
        transition: "none",
      },
    },
    viewport: {
      bg: "var(--navigation-menu-bg)",
      borderRadius: "l3",
      boxShadow: "lg",
      outline: "0",
      position: "absolute",
      top: "0",
      left: "0",
      "[data-side=top] > &": {
        top: "auto",
        bottom: "0",
      },
      overflow: "hidden",
      width: "var(--viewport-width)",
      height: "var(--viewport-height)",
      transformOrigin: "top center",
      transitionProperty: "width, height",
      transitionDuration: "moderate",
      transitionTimingFunction: "ease-out",
      "&[data-instant]": {
        transition: "none",
      },
      _open: {
        animationStyle: "scale-fade-in",
        animationDuration: "fast",
      },
      _closed: {
        animationStyle: "scale-fade-out",
        animationDuration: "faster",
      },
    },
    indicator: {
      bottom: "0",
      left: "0",
      height: "0.5",
      bg: "colorPalette.solid",
      borderRadius: "full",
      width: "var(--trigger-width)",
      translate: "var(--trigger-x) 0",
      transitionProperty: "translate, width",
      transitionDuration: "moderate",
      transitionTimingFunction: "ease-out",
      _open: {
        animationName: "fade-in",
        animationDuration: "fast",
      },
      _closed: {
        animationName: "fade-out",
        animationDuration: "faster",
      },
    },
    itemIndicator: {
      bg: "colorPalette.solid",
      borderRadius: "full",
      _horizontal: {
        height: "0.5",
        width: "full",
      },
      _vertical: {
        width: "0.5",
        height: "full",
      },
    },
    arrow: {
      boxSize: "2.5",
      bg: "var(--navigation-menu-bg)",
      rotate: "45deg",
      borderTopLeftRadius: "l1",
    },
  },
  variants: {
    variant: {
      subtle: {
        trigger: {
          _hover: {
            bg: "bg.muted",
          },
          _open: {
            bg: "bg.muted",
          },
        },
        link: {
          _hover: {
            bg: "bg.muted",
          },
          _current: {
            bg: "colorPalette.subtle",
            color: "colorPalette.fg",
          },
        },
      },
      solid: {
        trigger: {
          _hover: {
            bg: "bg.muted",
          },
          _open: {
            bg: "colorPalette.solid",
            color: "colorPalette.contrast",
            _hover: {
              bg: "colorPalette.solid",
            },
          },
        },
        link: {
          _hover: {
            bg: "bg.muted",
          },
          _current: {
            bg: "colorPalette.solid",
            color: "colorPalette.contrast",
            _hover: {
              bg: "colorPalette.solid",
            },
          },
        },
      },
      plain: {
        trigger: {
          color: "fg.muted",
          _hover: {
            color: "fg",
          },
          _open: {
            color: "fg",
          },
        },
        link: {
          color: "fg.muted",
          _hover: {
            color: "fg",
          },
          _current: {
            color: "colorPalette.fg",
            _hover: {
              color: "colorPalette.fg",
            },
          },
        },
      },
    },
    size: {
      sm: {
        trigger: {
          h: "8",
          px: "2.5",
          textStyle: "xs",
        },
        link: {
          minH: "8",
          px: "2.5",
          py: "1",
          textStyle: "xs",
        },
      },
      md: {
        trigger: {
          h: "9",
          px: "3",
          textStyle: "sm",
        },
        link: {
          minH: "9",
          px: "3",
          py: "1.5",
          textStyle: "sm",
        },
      },
      lg: {
        trigger: {
          h: "10",
          px: "4",
          textStyle: "md",
        },
        link: {
          minH: "10",
          px: "4",
          py: "2",
          textStyle: "md",
        },
      },
    },
  },
  defaultVariants: {
    variant: "subtle",
    size: "md",
  },
})
