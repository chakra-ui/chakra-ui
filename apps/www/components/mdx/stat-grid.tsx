import { SimpleGrid, Stat } from "@chakra-ui/react"

interface StatGridProps {
  items: Array<{ label: string; value: string; helpText?: string }>
}

export const StatGrid = ({ items }: StatGridProps) => {
  return (
    <SimpleGrid
      columns={{ base: 2, md: Math.min(items.length, 5) }}
      gap="4"
      marginBlock="8"
    >
      {items.map((item) => (
        <Stat.Root key={item.label} borderWidth="1px" rounded="md" p="4">
          <Stat.Label>{item.label}</Stat.Label>
          <Stat.ValueText textStyle="3xl">{item.value}</Stat.ValueText>
          {item.helpText && <Stat.HelpText>{item.helpText}</Stat.HelpText>}
        </Stat.Root>
      ))}
    </SimpleGrid>
  )
}
