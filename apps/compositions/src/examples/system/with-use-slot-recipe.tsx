"use client"

import { chakra, useSlotRecipe } from "@chakra-ui/react"

export const SystemWithUseSlotRecipe = () => {
  const alert = useSlotRecipe({ key: "alert" })

  const styles = alert({ variant: "solid" })

  return (
    <chakra.div css={styles.root}>
      <chakra.div css={styles.title}>Alert Title</chakra.div>
      <chakra.div css={styles.description}>Alert Description</chakra.div>
    </chakra.div>
  )
}
