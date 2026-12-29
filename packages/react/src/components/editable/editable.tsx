"use client"

import type { Assign } from "@ark-ui/react"
import {
  Editable as ArkEditable,
  type UseEditableProps,
  type UseEditableReturn,
  useEditable as useArkEditable,
  useEditableContext,
} from "@ark-ui/react/editable"
import { type HTMLArkProps, ark } from "@ark-ui/react/factory"
import { forwardRef } from "react"
import { useLiveRef } from "../../hooks/use-live-ref"
import { mergeProps } from "../../merge-props"
import {
  type HTMLChakraProps,
  type SlotRecipeProps,
  type UnstyledProp,
  createSlotRecipeContext,
} from "../../styled-system"
import { createSplitProps } from "../../utils"

////////////////////////////////////////////////////////////////////////////////////

const {
  withProvider,
  withContext,
  useStyles: useEditableStyles,
  PropsProvider,
} = createSlotRecipeContext({ key: "editable" })

export { useEditableStyles }

////////////////////////////////////////////////////////////////////////////////////

const CONTROL_SELECTOR =
  "[data-editable-control], [data-editable-edit-trigger], [data-editable-submit-trigger], [data-editable-cancel-trigger]"

export function useEditable(props: UseEditableProps): UseEditableReturn {
  const editable = useArkEditable({
    ...props,
    onInteractOutside(details) {
      props.onInteractOutside?.(details)
      if (details.defaultPrevented) return
      if (!(details.target instanceof Element)) return
      const root = details.target
        .closest(CONTROL_SELECTOR)
        ?.closest("[data-editable-root]")
      const inputId = editableRef.current.getInputProps().id
      if (inputId && root?.querySelector(`[id="${CSS.escape(inputId)}"]`)) {
        details.preventDefault()
      }
    },
  })
  const editableRef = useLiveRef(editable)
  return editable
}

////////////////////////////////////////////////////////////////////////////////////

export interface EditableRootProviderBaseProps
  extends
    Assign<ArkEditable.RootProviderBaseProps, SlotRecipeProps<"editable">>,
    UnstyledProp {}

export interface EditableRootProviderProps extends Omit<
  HTMLChakraProps<"div", EditableRootProviderBaseProps>,
  "defaultValue"
> {}

interface RootProviderElementProps extends HTMLArkProps<"div"> {
  value: UseEditableReturn
}

const RootProviderElement = forwardRef<
  HTMLDivElement,
  RootProviderElementProps
>(function EditableRootProvider({ value, ...props }, ref) {
  return (
    <ArkEditable.RootProvider value={value}>
      <ark.div ref={ref} data-editable-root="" {...props} />
    </ArkEditable.RootProvider>
  )
})

export const EditableRootProvider = withProvider<
  HTMLDivElement,
  EditableRootProviderProps
>(RootProviderElement, "root", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface EditableRootBaseProps
  extends Assign<UseEditableProps, SlotRecipeProps<"editable">>, UnstyledProp {}

export interface EditableRootProps extends Omit<
  HTMLChakraProps<"div", EditableRootBaseProps>,
  "defaultValue"
> {}

const splitEditableProps = createSplitProps<UseEditableProps>([
  "activationMode",
  "canEdit",
  "defaultEditingValue",
  "disabled",
  "editingValue",
  "finalFocusEl",
  "getValueText",
  "id",
  "ids",
  "onCancel",
  "onCommit",
  "onEditingValueChange",
  "onInteractOutside",
  "validate",
])

const RootElement = forwardRef<
  HTMLDivElement,
  Assign<HTMLArkProps<"div">, UseEditableProps>
>(function EditableRoot(props, ref) {
  const [editableProps, localProps] = splitEditableProps(props)
  const editable = useEditable(editableProps)
  return <RootProviderElement ref={ref} value={editable} {...localProps} />
})

export const EditableRoot = withProvider<HTMLDivElement, EditableRootProps>(
  RootElement,
  "root",
  { forwardAsChild: true },
)

////////////////////////////////////////////////////////////////////////////////////

export const EditablePropsProvider =
  PropsProvider as React.Provider<EditableRootBaseProps>

////////////////////////////////////////////////////////////////////////////////////

export interface EditablePreviewProps
  extends HTMLChakraProps<"span", ArkEditable.PreviewBaseProps>, UnstyledProp {}

export const EditablePreview = withContext<
  HTMLSpanElement,
  EditablePreviewProps
>(ArkEditable.Preview, "preview", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface EditableLabelProps
  extends HTMLChakraProps<"label">, UnstyledProp {}

const LabelElement = forwardRef<HTMLLabelElement, HTMLArkProps<"label">>(
  function EditableLabel(props, ref) {
    const editable = useEditableContext()
    const labelProps: HTMLArkProps<"label"> = {
      htmlFor: editable.getInputProps().id,
      onClick(event) {
        if (editable.editing) return
        const previewId = editable.getPreviewProps().id
        if (!previewId) return
        const root = event.currentTarget.getRootNode() as Document | ShadowRoot
        root.getElementById(previewId)?.focus()
      },
    }
    return <ark.label ref={ref} {...mergeProps(labelProps, props)} />
  },
)

export const EditableLabel = withContext<HTMLLabelElement, EditableLabelProps>(
  LabelElement,
  "label",
  { forwardAsChild: true },
)

////////////////////////////////////////////////////////////////////////////////////

export interface EditableInputProps
  extends HTMLChakraProps<"input", ArkEditable.InputBaseProps>, UnstyledProp {}

export const EditableInput = withContext<HTMLInputElement, EditableInputProps>(
  ArkEditable.Input,
  "input",
  { forwardAsChild: true },
)

////////////////////////////////////////////////////////////////////////////////////

export interface EditableTextareaProps
  extends
    HTMLChakraProps<"textarea", ArkEditable.InputBaseProps>,
    UnstyledProp {}

const ArkEditableTextarea = forwardRef<
  HTMLTextAreaElement,
  EditableTextareaProps
>(function EditableTextarea(props, ref) {
  const editable = useEditableContext()
  const mergedProps = mergeProps(editable.getInputProps(), props)
  return <ark.textarea ref={ref} {...mergedProps} />
})

export const EditableTextarea = withContext<
  HTMLInputElement,
  EditableTextareaProps
>(ArkEditableTextarea, "input", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface EditableControlProps
  extends HTMLChakraProps<"div">, UnstyledProp {}

export const EditableControl = withContext<
  HTMLDivElement,
  EditableControlProps
>("div", "control", {
  defaultProps: { "data-editable-control": "" },
})

////////////////////////////////////////////////////////////////////////////////////

export interface EditableAreaProps
  extends HTMLChakraProps<"div">, UnstyledProp {}

export const EditableArea = withContext<HTMLDivElement, EditableAreaProps>(
  "div",
  "area",
)

////////////////////////////////////////////////////////////////////////////////////

export interface EditableEditTriggerProps
  extends HTMLChakraProps<"button">, UnstyledProp {}

const EditTriggerElement = forwardRef<
  HTMLButtonElement,
  HTMLArkProps<"button">
>(function EditableEditTrigger(props, ref) {
  const editable = useEditableContext()
  const triggerProps: HTMLArkProps<"button"> = {
    type: "button",
    "aria-label": "edit",
    hidden: editable.editing,
    disabled: !editable.isEditable(""),
    onClick() {
      editable.edit()
    },
  }
  return (
    <ark.button
      ref={ref}
      data-editable-edit-trigger=""
      {...mergeProps(triggerProps, props)}
    />
  )
})

export const EditableEditTrigger = withContext<
  HTMLButtonElement,
  EditableEditTriggerProps
>(EditTriggerElement, "editTrigger", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface EditableSubmitTriggerProps
  extends HTMLChakraProps<"button">, UnstyledProp {}

const SubmitTriggerElement = forwardRef<
  HTMLButtonElement,
  HTMLArkProps<"button">
>(function EditableSubmitTrigger(props, ref) {
  const editable = useEditableContext()
  const triggerProps: HTMLArkProps<"button"> = {
    type: "button",
    "aria-label": "submit",
    hidden: !editable.editing,
    onClick() {
      editable.commit()
    },
  }
  return (
    <ark.button
      ref={ref}
      data-editable-submit-trigger=""
      {...mergeProps(triggerProps, props)}
    />
  )
})

export const EditableSubmitTrigger = withContext<
  HTMLButtonElement,
  EditableSubmitTriggerProps
>(SubmitTriggerElement, "submitTrigger", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export interface EditableCancelTriggerProps
  extends HTMLChakraProps<"button">, UnstyledProp {}

const CancelTriggerElement = forwardRef<
  HTMLButtonElement,
  HTMLArkProps<"button">
>(function EditableCancelTrigger(props, ref) {
  const editable = useEditableContext()
  const triggerProps: HTMLArkProps<"button"> = {
    type: "button",
    "aria-label": "cancel",
    hidden: !editable.editing,
    onClick() {
      editable.cancel()
    },
  }
  return (
    <ark.button
      ref={ref}
      data-editable-cancel-trigger=""
      {...mergeProps(triggerProps, props)}
    />
  )
})

export const EditableCancelTrigger = withContext<
  HTMLButtonElement,
  EditableCancelTriggerProps
>(CancelTriggerElement, "cancelTrigger", { forwardAsChild: true })

////////////////////////////////////////////////////////////////////////////////////

export const EditableContext = ArkEditable.Context
