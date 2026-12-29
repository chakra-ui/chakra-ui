"use client"

import type { Assign } from "@ark-ui/react"
import { Progress as ArkProgress } from "@ark-ui/react/progress"
import {
  type HTMLChakraProps,
  type SlotRecipeProps,
  type UnstyledProp,
  createSlotRecipeContext,
} from "../../styled-system"

////////////////////////////////////////////////////////////////////////////////////

const {
  withProvider,
  withContext,
  useStyles: useProgressCircleStyles,
  PropsProvider,
} = createSlotRecipeContext({ key: "progressCircle" })

export { useProgressCircleStyles }

////////////////////////////////////////////////////////////////////////////////////

export interface ProgressCircleRootProviderBaseProps
  extends
    Assign<
      ArkProgress.RootProviderBaseProps,
      SlotRecipeProps<"progressCircle">
    >,
    UnstyledProp {}

export interface ProgressCircleRootProviderProps extends Omit<
  HTMLChakraProps<"div", ProgressCircleRootProviderBaseProps>,
  "defaultValue"
> {}

export const ProgressCircleRootProvider = withProvider<
  HTMLDivElement,
  ProgressCircleRootProviderProps
>(ArkProgress.RootProvider, "root", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface ProgressCircleRootBaseProps
  extends
    Assign<ArkProgress.RootBaseProps, SlotRecipeProps<"progressCircle">>,
    UnstyledProp {}

export interface ProgressCircleRootProps extends Omit<
  HTMLChakraProps<"div", ProgressCircleRootBaseProps>,
  "defaultValue"
> {}

export const ProgressCircleRoot = withProvider<
  HTMLDivElement,
  ProgressCircleRootProps
>(ArkProgress.Root, "root", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export const ProgressCirclePropsProvider =
  PropsProvider as React.Provider<ProgressCircleRootBaseProps>

////////////////////////////////////////////////////////////////////////////////////

export interface ProgressCircleLabelProps
  extends HTMLChakraProps<"div", ArkProgress.LabelBaseProps>, UnstyledProp {}

export const ProgressCircleLabel = withContext<
  HTMLDivElement,
  ProgressCircleLabelProps
>(ArkProgress.Label, "label", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface ProgressCircleCircleProps
  extends HTMLChakraProps<"svg", ArkProgress.CircleBaseProps>, UnstyledProp {}

export const ProgressCircleCircle = withContext<
  SVGSVGElement,
  ProgressCircleCircleProps
>(ArkProgress.Circle, "circle", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface ProgressCircleTrackProps
  extends HTMLChakraProps<"circle", ArkProgress.TrackBaseProps>, UnstyledProp {}

export const ProgressCircleTrack = withContext<
  SVGCircleElement,
  ProgressCircleTrackProps
>(ArkProgress.CircleTrack, "circleTrack", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface ProgressCircleRangeProps
  extends HTMLChakraProps<"circle", ArkProgress.RangeBaseProps>, UnstyledProp {}

export const ProgressCircleRange = withContext<
  SVGCircleElement,
  ProgressCircleRangeProps
>(ArkProgress.CircleRange, "circleRange", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface ProgressCircleValueTextProps
  extends
    HTMLChakraProps<"div", ArkProgress.ValueTextBaseProps>,
    UnstyledProp {}

export const ProgressCircleValueText = withContext<
  HTMLDivElement,
  ProgressCircleValueTextProps
>(ArkProgress.ValueText, "valueText", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export const ProgressCircleContext = ArkProgress.Context
