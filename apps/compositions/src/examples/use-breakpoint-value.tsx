"use client"

import { Center, SimpleGrid, useBreakpointValue } from "@chakra-ui/react"

export const UseBreakpointValue = () => {
  const columns = useBreakpointValue({ base: 1, md: 2, lg: 4 })

  return (
    <SimpleGrid columns={columns} gap="2" width="full">
      {Array.from({ length: 4 }, (_, index) => (
        <Center key={index} h="16" bg="bg.muted" rounded="l2" textStyle="sm">
          {columns} {columns === 1 ? "column" : "columns"}
        </Center>
      ))}
    </SimpleGrid>
  )
}
