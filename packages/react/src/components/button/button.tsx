"use client"

import { dataAttr } from "@ark-ui/react"
import { type PolymorphicProps, ark } from "@ark-ui/react/factory"
import {
  type HTMLChakraProps,
  chakra,
  createRecipeContext,
} from "@chakra-ui/react/jsx"
import { type ButtonVariantProps, button } from "@chakra-ui/react/recipes"
import { forwardRef, useMemo } from "react"
import { mergeProps } from "../../merge-props"
import { Loader } from "../loader"

const { PropsProvider, usePropsContext } = createRecipeContext(button)

const StyledButton = chakra(ark.button, button)

export interface ButtonLoadingProps {
  /**
   * If `true`, the button will show a loading spinner.
   * @default false
   */
  loading?: boolean | undefined
  /**
   * The text to show while loading.
   */
  loadingText?: React.ReactNode | undefined
  /**
   * The spinner to show while loading.
   */
  spinner?: React.ReactNode | undefined
  /**
   * The placement of the spinner
   * @default "start"
   */
  spinnerPlacement?: "start" | "end" | undefined
}

export interface ButtonBaseProps
  extends ButtonVariantProps, ButtonLoadingProps {
  unstyled?: boolean | undefined
}

export interface ButtonProps
  extends
    Omit<HTMLChakraProps<"button">, keyof ButtonBaseProps>,
    ButtonBaseProps,
    PolymorphicProps {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(inProps, ref) {
    const propsContext = usePropsContext()
    const props = useMemo<ButtonProps>(
      () => mergeProps(propsContext ?? {}, inProps),
      [propsContext, inProps],
    )
    const {
      loading,
      loadingText,
      children,
      spinner,
      spinnerPlacement,
      ...rest
    } = props
    return (
      <StyledButton
        type="button"
        ref={ref}
        {...rest}
        data-loading={dataAttr(loading)}
        disabled={loading || rest.disabled}
      >
        {!props.asChild && loading ? (
          <Loader
            spinner={spinner}
            text={loadingText}
            spinnerPlacement={spinnerPlacement}
          >
            {children}
          </Loader>
        ) : (
          children
        )}
      </StyledButton>
    )
  },
)

Button.displayName = "Button"

export const ButtonPropsProvider =
  PropsProvider as React.Provider<ButtonBaseProps>
