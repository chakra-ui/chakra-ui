"use client"

import { type PolymorphicProps, ark } from "@ark-ui/react/factory"
import {
  type HTMLChakraProps,
  createSlotRecipeContext,
} from "@chakra-ui/react/jsx"
import { type CardVariantProps, card } from "@chakra-ui/react/recipes"
import type { JSX } from "react"

interface CardComponent<Props> {
  (props: Props): JSX.Element
  displayName?: string | undefined
}

////////////////////////////////////////////////////////////////////////////////////

const {
  withProvider,
  withContext,
  useClassNames: useCardClassNames,
  PropsProvider,
} = createSlotRecipeContext(card)

export { useCardClassNames }

////////////////////////////////////////////////////////////////////////////////////

export interface CardRootBaseProps extends CardVariantProps {
  unstyled?: boolean | undefined
}

export interface CardRootProps
  extends
    Omit<HTMLChakraProps<"div">, keyof CardRootBaseProps>,
    CardRootBaseProps,
    PolymorphicProps {}

export const CardRoot: CardComponent<CardRootProps> = withProvider(
  ark.div,
  "root",
)

CardRoot.displayName = "CardRoot"

////////////////////////////////////////////////////////////////////////////////////

export const CardPropsProvider =
  PropsProvider as React.Provider<CardRootBaseProps>

////////////////////////////////////////////////////////////////////////////////////

export interface CardBodyProps
  extends HTMLChakraProps<"div">, PolymorphicProps {}

export const CardBody: CardComponent<CardBodyProps> = withContext(
  ark.div,
  "body",
)

CardBody.displayName = "CardBody"

////////////////////////////////////////////////////////////////////////////////////

export interface CardHeaderProps
  extends HTMLChakraProps<"div">, PolymorphicProps {}

export const CardHeader: CardComponent<CardHeaderProps> = withContext(
  ark.div,
  "header",
)

CardHeader.displayName = "CardHeader"

////////////////////////////////////////////////////////////////////////////////////

export interface CardFooterProps
  extends HTMLChakraProps<"div">, PolymorphicProps {}

export const CardFooter: CardComponent<CardFooterProps> = withContext(
  ark.div,
  "footer",
)

CardFooter.displayName = "CardFooter"

////////////////////////////////////////////////////////////////////////////////////

export interface CardTitleProps
  extends HTMLChakraProps<"h2">, PolymorphicProps {}

export const CardTitle: CardComponent<CardTitleProps> = withContext(
  ark.h3,
  "title",
)

CardTitle.displayName = "CardTitle"

////////////////////////////////////////////////////////////////////////////////////

export interface CardDescriptionProps
  extends HTMLChakraProps<"p">, PolymorphicProps {}

export const CardDescription: CardComponent<CardDescriptionProps> = withContext(
  ark.p,
  "description",
)

CardDescription.displayName = "CardDescription"
