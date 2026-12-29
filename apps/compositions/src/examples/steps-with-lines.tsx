import { Button, Center, HStack, Steps } from "@chakra-ui/react"

export const StepsWithLines = () => {
  return (
    <Steps.Root defaultValue="step-2" items={steps}>
      <Steps.List gap="4">
        {steps.map((item) => (
          <Steps.Item
            flex="1!"
            flexDir="column"
            alignItems="flex-start"
            value={item.value}
            key={item.value}
            gap="2"
          >
            <Steps.Separator h="3px" flex="unset" display="initial!" mx="0!" />
            <Steps.Trigger>
              <Steps.Title>{item.title}</Steps.Title>
            </Steps.Trigger>
          </Steps.Item>
        ))}
      </Steps.List>

      {steps.map((item) => (
        <Steps.Content value={item.value} key={item.value}>
          <Center minHeight="20" borderWidth="1px">
            {item.title} - {item.description}
          </Center>
        </Steps.Content>
      ))}

      <Steps.CompletedContent>
        <Center minHeight="20" borderWidth="1px">
          Complete - Thank you!
        </Center>
      </Steps.CompletedContent>

      <HStack mt="5">
        <Steps.PrevTrigger asChild>
          <Button size="sm" variant="outline">
            Prev
          </Button>
        </Steps.PrevTrigger>

        <Steps.NextTrigger asChild>
          <Button size="sm" variant="outline">
            Next
          </Button>
        </Steps.NextTrigger>
      </HStack>
    </Steps.Root>
  )
}

const steps = [
  {
    value: "step-1",
    completed: true,
    title: "Step One",
    description: "Contact Info",
  },
  { value: "step-2", title: "Step Two", description: "Date & Time" },
  { value: "step-3", title: "Step Three", description: "Select Rooms" },
]
