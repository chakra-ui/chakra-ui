"use client"

import {
  Button,
  ButtonGroup,
  For,
  Span,
  Steps,
  type StepsRootProps,
  useSlotRecipe,
} from "@chakra-ui/react"
import { colorPalettes } from "compositions/lib/color-palettes"
import { PlaygroundTable } from "compositions/lib/playground-table"

export const StepsVariantTable = () => {
  const recipe = useSlotRecipe({ key: "steps" })
  return (
    <PlaygroundTable>
      <thead>
        <tr>
          <td />
          <For each={recipe.variantMap.variant}>
            {(v) => <td key={v}>{v}</td>}
          </For>
        </tr>
      </thead>
      <tbody>
        <For each={colorPalettes}>
          {(c) => (
            <tr key={c}>
              <td>
                <Span fontSize="sm" color="fg.muted" minW="8ch">
                  {c}
                </Span>
              </td>
              <For each={recipe.variantMap.variant}>
                {(v) => (
                  <td key={v}>
                    <DemoSteps
                      variant={v}
                      colorPalette={c}
                      minW="600px"
                      defaultValue="step-2"
                    />
                  </td>
                )}
              </For>
            </tr>
          )}
        </For>
      </tbody>
    </PlaygroundTable>
  )
}

const DemoSteps = (props: Omit<StepsRootProps, "items">) => {
  return (
    <Steps.Root items={steps} {...props}>
      <Steps.List>
        {steps.map((step) => (
          <Steps.Item key={step.value} value={step.value} title={step.title}>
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
