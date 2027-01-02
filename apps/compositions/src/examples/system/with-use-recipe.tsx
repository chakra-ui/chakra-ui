"use client"

import { chakra, useRecipe } from "@chakra-ui/react"

export const SystemWithUseRecipe = () => {
  const button = useRecipe({ key: "button" })
  return (
    <chakra.div css={button({ size: "md" })}>Styled like a button</chakra.div>
  )
}
