import { Box, Button, ButtonGroup, Steps } from "@chakra-ui/react"

export const StepsWithDescription = () => {
  return (
    <Steps.Root defaultValue="step-2" items={steps}>
      <Steps.List>
        {steps.map((step) => (
          <Steps.Item key={step.value} value={step.value} title={step.title}>
            <Steps.Indicator />
            <Box>
              <Steps.Title>{step.title}</Steps.Title>
              <Steps.Description>{step.description}</Steps.Description>
            </Box>
            <Steps.Separator />
          </Steps.Item>
        ))}
      </Steps.List>

      {steps.map((step) => (
        <Steps.Content key={step.value} value={step.value}>
          {step.content}
        </Steps.Content>
      ))}
      <Steps.CompletedContent>All steps are complete!</Steps.CompletedContent>

      <ButtonGroup size="sm" variant="outline">
        <Steps.PrevTrigger asChild>
          <Button>Prev</Button>
        </Steps.PrevTrigger>
        <Steps.NextTrigger asChild>
          <Button>Next</Button>
        </Steps.NextTrigger>
      </ButtonGroup>
    </Steps.Root>
  )
}

const steps = [
  {
    value: "step-1",
    completed: true,
    title: "Step 1",
    content: "Step 1 content",
    description: "This step",
  },
  {
    value: "step-2",
    title: "Step 2",
    content: "Step 2 content",
    description: "That step",
  },
  {
    value: "step-3",
    title: "Step 3",
    content: "Step 3 content",
    description: "Final step",
  },
]
