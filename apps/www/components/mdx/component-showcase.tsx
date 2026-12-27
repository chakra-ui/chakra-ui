import { docs } from "@/.velite"
import { Box, Center, HStack, SimpleGrid, Span, Stack } from "@chakra-ui/react"
import Link from "next/link"
import { LuCode } from "react-icons/lu"
import { getComponent } from "../illustrations"

interface ComponentShowcaseProps {
  items: Array<{
    /** File name of the component's docs page, e.g. `date-picker` */
    name: string
    /** Version the component shipped in, e.g. `v3.34` */
    version: string
  }>
}

export const ComponentShowcase = (props: ComponentShowcaseProps) => {
  const { items } = props
  return (
    <Box marginBlock="8">
      <SimpleGrid columns={{ base: 2, md: 3 }} gap="4">
        {items.map(({ name, version }) => {
          const slug = `docs/components/${name}`
          const doc = docs.find((doc) => doc.slug === slug)
          const Illustration = getComponent(name) ?? LuCode
          return (
            <Stack
              asChild
              key={name}
              gap="0"
              borderWidth="1px"
              rounded="md"
              overflow="hidden"
              focusRing="inside"
              transition="border-color"
              _hover={{ borderColor: "teal.solid" }}
            >
              <Link href={`/${slug}`}>
                <Center height="120px" bg="bg.muted">
                  <Illustration width="100%" height="100%" aria-hidden />
                </Center>
                <HStack
                  justify="space-between"
                  flexWrap="wrap"
                  gapX="2"
                  gapY="0"
                  px="4"
                  py="3"
                  textStyle="sm"
                >
                  <Span fontWeight="medium">{doc?.title ?? name}</Span>
                  <Span color="fg.muted">{version}</Span>
                </HStack>
              </Link>
            </Stack>
          )
        })}
      </SimpleGrid>
    </Box>
  )
}
