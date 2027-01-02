"use client"

import { Spinner, Stack, chakra, useSlotRecipe } from "@chakra-ui/react"
import {
  HiCheckCircle,
  HiExclamationCircle,
  HiX,
  HiXCircle,
} from "react-icons/hi"

export const ToasterStatic = () => {
  const recipe = useSlotRecipe({ key: "toast" })
  const styles = recipe()

  return (
    <Stack gap="8">
      <chakra.div width="420px" css={styles.root}>
        <Spinner size="sm" color="red" />
        <Stack gap="1" flex="1" maxWidth="100%">
          <chakra.div css={styles.title}>Loading...</chakra.div>
          <chakra.div css={styles.description}>
            Some description of the loading.
          </chakra.div>
        </Stack>
        <chakra.div as="button" css={styles.actionTrigger}>
          Retry
        </chakra.div>
        <chakra.div
          as="button"
          css={styles.closeTrigger}
          className="chakra-toast__closeTrigger"
        >
          <HiX />
        </chakra.div>
      </chakra.div>

      <chakra.div data-type="error" width="420px" css={styles.root}>
        <chakra.div css={styles.indicator} asChild>
          <HiXCircle />
        </chakra.div>
        <Stack gap="1" flex="1" maxWidth="100%">
          <chakra.div css={styles.title}>Error</chakra.div>
          <chakra.div css={styles.description}>
            Some description of the error
          </chakra.div>
        </Stack>
        <chakra.div as="button" css={styles.actionTrigger}>
          Retry
        </chakra.div>
        <chakra.div
          as="button"
          css={styles.closeTrigger}
          className="chakra-toast__closeTrigger"
        >
          <HiX />
        </chakra.div>
      </chakra.div>

      <chakra.div data-type="success" width="420px" css={styles.root}>
        <chakra.div css={styles.indicator} asChild>
          <HiCheckCircle />
        </chakra.div>
        <Stack gap="1" flex="1" maxWidth="100%">
          <chakra.div css={styles.title}>Success</chakra.div>
          <chakra.div css={styles.description}>
            Some description of the success
          </chakra.div>
        </Stack>
        <chakra.div as="button" css={styles.actionTrigger}>
          Retry
        </chakra.div>
        <chakra.div
          as="button"
          css={styles.closeTrigger}
          className="chakra-toast__closeTrigger"
        >
          <HiX />
        </chakra.div>
      </chakra.div>

      <chakra.div data-type="warning" width="420px" css={styles.root}>
        <chakra.div css={styles.indicator} asChild>
          <HiExclamationCircle />
        </chakra.div>
        <Stack gap="1" flex="1" maxWidth="100%">
          <chakra.div css={styles.title}>Warning</chakra.div>
          <chakra.div css={styles.description}>
            Some description of the warning
          </chakra.div>
        </Stack>
        <chakra.div as="button" css={styles.actionTrigger}>
          Retry
        </chakra.div>
        <chakra.div
          as="button"
          css={styles.closeTrigger}
          className="chakra-toast__closeTrigger"
        >
          <HiX />
        </chakra.div>
      </chakra.div>
    </Stack>
  )
}
