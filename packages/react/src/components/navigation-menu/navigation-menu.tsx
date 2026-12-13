"use client"

import type { Assign } from "@ark-ui/react"
import {
  NavigationMenu as ArkNavigationMenu,
  useNavigationMenuContext,
} from "@ark-ui/react/navigation-menu"
import { forwardRef } from "react"
import { createContext } from "../../create-context"
import {
  type HTMLChakraProps,
  type SlotRecipeProps,
  type UnstyledProp,
  createSlotRecipeContext,
} from "../../styled-system"
import { ChevronDownIcon } from "../icons"

////////////////////////////////////////////////////////////////////////////////////

const {
  withProvider,
  withContext,
  useStyles: useNavigationMenuStyles,
  PropsProvider,
} = createSlotRecipeContext({ key: "navigationMenu" })

export { useNavigationMenuStyles }

////////////////////////////////////////////////////////////////////////////////////

export interface NavigationMenuRootProviderBaseProps
  extends
    Assign<
      ArkNavigationMenu.RootProviderBaseProps,
      SlotRecipeProps<"navigationMenu">
    >,
    UnstyledProp {}

export interface NavigationMenuRootProviderProps extends HTMLChakraProps<
  "nav",
  NavigationMenuRootProviderBaseProps
> {}

export const NavigationMenuRootProvider = withProvider<
  HTMLElement,
  NavigationMenuRootProviderProps
>(ArkNavigationMenu.RootProvider, "root", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface NavigationMenuRootBaseProps
  extends
    Assign<ArkNavigationMenu.RootBaseProps, SlotRecipeProps<"navigationMenu">>,
    UnstyledProp {}

export interface NavigationMenuRootProps extends HTMLChakraProps<
  "nav",
  NavigationMenuRootBaseProps
> {}

export const NavigationMenuRoot = withProvider<
  HTMLElement,
  NavigationMenuRootProps
>(ArkNavigationMenu.Root, "root", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export const NavigationMenuPropsProvider =
  PropsProvider as React.Provider<NavigationMenuRootBaseProps>

////////////////////////////////////////////////////////////////////////////////////

export interface NavigationMenuListProps
  extends
    HTMLChakraProps<"div", ArkNavigationMenu.ListBaseProps>,
    UnstyledProp {}

export const NavigationMenuList = withContext<
  HTMLDivElement,
  NavigationMenuListProps
>(ArkNavigationMenu.List, "list", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface NavigationMenuItemProps
  extends
    HTMLChakraProps<"div", ArkNavigationMenu.ItemBaseProps>,
    UnstyledProp {}

const [ItemValueProvider, useItemValue] = createContext<string | undefined>({
  name: "NavigationMenuItemValueContext",
  strict: false,
})

const StyledItem = withContext<HTMLDivElement, NavigationMenuItemProps>(
  ArkNavigationMenu.Item,
  "item",
  { forwardAsChild: true },
)

export const NavigationMenuItem = forwardRef<
  HTMLDivElement,
  NavigationMenuItemProps
>(function NavigationMenuItem(props, ref) {
  return (
    <ItemValueProvider value={props.value}>
      <StyledItem ref={ref} {...props} />
    </ItemValueProvider>
  )
})

////////////////////////////////////////////////////////////////////////////////////

export interface NavigationMenuTriggerIndicatorProps
  extends HTMLChakraProps<"span">, UnstyledProp {}

const StyledTriggerIndicator = withContext<
  HTMLSpanElement,
  NavigationMenuTriggerIndicatorProps
>("span", "triggerIndicator")

export const NavigationMenuTriggerIndicator = forwardRef<
  HTMLSpanElement,
  NavigationMenuTriggerIndicatorProps
>(function NavigationMenuTriggerIndicator(props, ref) {
  const api = useNavigationMenuContext()
  const value = useItemValue()
  const open = value != null && api.value === value
  return (
    <StyledTriggerIndicator
      ref={ref}
      aria-hidden
      data-state={open ? "open" : "closed"}
      data-orientation={api.orientation}
      {...props}
    >
      {props.children ?? <ChevronDownIcon />}
    </StyledTriggerIndicator>
  )
})

////////////////////////////////////////////////////////////////////////////////////

export interface NavigationMenuTriggerProps
  extends
    HTMLChakraProps<"button", ArkNavigationMenu.TriggerBaseProps>,
    UnstyledProp {}

export const NavigationMenuTrigger = withContext<
  HTMLButtonElement,
  NavigationMenuTriggerProps
>(ArkNavigationMenu.Trigger, "trigger", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface NavigationMenuContentProps
  extends
    HTMLChakraProps<"div", ArkNavigationMenu.ContentBaseProps>,
    UnstyledProp {}

const StyledContent = withContext<HTMLDivElement, NavigationMenuContentProps>(
  ArkNavigationMenu.Content,
  "content",
  { forwardAsChild: true },
)

export const NavigationMenuContent = forwardRef<
  HTMLDivElement,
  NavigationMenuContentProps
>(function NavigationMenuContent(props, ref) {
  const api = useNavigationMenuContext()
  return (
    <StyledContent
      ref={ref}
      data-viewport={api.isViewportRendered ? "" : undefined}
      {...props}
    />
  )
})

////////////////////////////////////////////////////////////////////////////////////

export interface NavigationMenuLinkProps
  extends HTMLChakraProps<"a", ArkNavigationMenu.LinkBaseProps>, UnstyledProp {}

export const NavigationMenuLink = withContext<
  HTMLAnchorElement,
  NavigationMenuLinkProps
>(ArkNavigationMenu.Link, "link", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface NavigationMenuIndicatorProps
  extends
    HTMLChakraProps<"div", ArkNavigationMenu.IndicatorBaseProps>,
    UnstyledProp {}

export const NavigationMenuIndicator = withContext<
  HTMLDivElement,
  NavigationMenuIndicatorProps
>(ArkNavigationMenu.Indicator, "indicator", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface NavigationMenuItemIndicatorProps
  extends
    HTMLChakraProps<"div", ArkNavigationMenu.ItemIndicatorBaseProps>,
    UnstyledProp {}

export const NavigationMenuItemIndicator = withContext<
  HTMLDivElement,
  NavigationMenuItemIndicatorProps
>(ArkNavigationMenu.ItemIndicator, "itemIndicator", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface NavigationMenuArrowProps
  extends
    HTMLChakraProps<"div", ArkNavigationMenu.ArrowBaseProps>,
    UnstyledProp {}

export const NavigationMenuArrow = withContext<
  HTMLDivElement,
  NavigationMenuArrowProps
>(ArkNavigationMenu.Arrow, "arrow", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface NavigationMenuViewportPositionerProps
  extends
    HTMLChakraProps<"div", ArkNavigationMenu.ViewportPositionerBaseProps>,
    UnstyledProp {}

export const NavigationMenuViewportPositioner = withContext<
  HTMLDivElement,
  NavigationMenuViewportPositionerProps
>(ArkNavigationMenu.ViewportPositioner, "viewportPositioner", {
  forwardAsChild: true,
})

////////////////////////////////////////////////////////////////////////////////////

export interface NavigationMenuViewportProps
  extends
    HTMLChakraProps<"div", ArkNavigationMenu.ViewportBaseProps>,
    UnstyledProp {}

export const NavigationMenuViewport = withContext<
  HTMLDivElement,
  NavigationMenuViewportProps
>(ArkNavigationMenu.Viewport, "viewport", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export const NavigationMenuContext = ArkNavigationMenu.Context

export interface NavigationMenuValueChangeDetails
  extends ArkNavigationMenu.ValueChangeDetails {}
