import { Button, ButtonGroup, Steps } from "@chakra-ui/react"

export const StepsWithTrigger = () => {
  return (
    <Steps.Root defaultValue="step-2" items={steps}>
      <Steps.List>
        {steps.map((step) => (
          <Steps.Item key={step.value} value={step.value} title={step.title}>
            <Steps.Trigger>
              <Steps.Indicator />
              <Steps.Title>{step.title}</Steps.Title>
            </Steps.Trigger>
            <Steps.Separator />
          </Steps.Item>
        ))}
      </Steps.List>

      {steps.map((step) => (
        <Steps.Content key={step.value} value={step.value}>
          {step.description}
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
    description: "Step 1 description",
  },
  {
    value: "step-2",
    title: "Step 2",
    description: "Step 2 description",
  },
  {
    value: "step-3",
    title: "Step 3",
    description: "Step 3 description",
  },
]
