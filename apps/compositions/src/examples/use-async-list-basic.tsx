"use client"

import { Button, Spinner, Stack, Text, useAsyncList } from "@chakra-ui/react"

const fruits = [
  "Apple",
  "Banana",
  "Cherry",
  "Grape",
  "Kiwi",
  "Lemon",
  "Mango",
  "Orange",
  "Peach",
  "Pear",
  "Plum",
  "Strawberry",
]

const PAGE_SIZE = 4

export const UseAsyncListBasic = () => {
  const list = useAsyncList<string, number>({
    async load({ cursor = 0 }) {
      await new Promise((resolve) => setTimeout(resolve, 600))
      const next = cursor + PAGE_SIZE
      return {
        items: fruits.slice(cursor, next),
        cursor: next < fruits.length ? next : undefined,
      }
    },
  })

  return (
    <Stack align="flex-start" gap="1" textStyle="sm">
      {list.items.map((item) => (
        <Text key={item}>{item}</Text>
      ))}
      {list.loading ? (
        <Spinner size="sm" />
      ) : list.hasMore ? (
        <Button size="xs" variant="outline" mt="2" onClick={list.loadMore}>
          Load more
        </Button>
      ) : null}
    </Stack>
  )
}
