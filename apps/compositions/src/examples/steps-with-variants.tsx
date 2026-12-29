import { Button, ButtonGroup, For, Stack, Steps } from "@chakra-ui/react"

export const StepsWithVariants = () => {
  return (
    <Stack gap="16">
      <For each={["subtle", "solid"]}>
        {(variant) => (
          <Steps.Root key={variant} variant={variant} items={steps}>
            <Steps.List>
              {steps.map((step) => (
                <Steps.Item
                  key={step.value}
                  value={step.value}
                  title={step.title}
                >
                  <Steps.Indicator />
                  <Steps.Title>{step.title}</Steps.Title>
                  <Steps.Separator />
                </Steps.Item>
              ))}
            </Steps.List>

            {steps.map((step) => (
              <Steps.Content key={step.value} value={step.value}>
                {step.description}
              </Steps.Content>
            ))}
            <Steps.CompletedContent>
              All steps are complete!
            </Steps.CompletedContent>

            <ButtonGroup size="sm" variant="outline">
              <Steps.PrevTrigger asChild>
                <Button>Prev</Button>
              </Steps.PrevTrigger>
              <Steps.NextTrigger asChild>
                <Button>Next</Button>
              </Steps.NextTrigger>
            </ButtonGroup>
          </Steps.Root>
        )}
      </For>
    </Stack>
  )
}

const steps = [
  {
    value: "step-1",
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
