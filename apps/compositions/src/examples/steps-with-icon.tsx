import { Button, ButtonGroup, Steps } from "@chakra-ui/react"
import { LuCalendar, LuCheck, LuUser, LuWallet } from "react-icons/lu"

export const StepsWithIcon = () => {
  return (
    <Steps.Root defaultValue="step-2" items={steps} size="sm">
      <Steps.List>
        {steps.map((step) => (
          <Steps.Item key={step.value} value={step.value}>
            <Steps.Indicator>
              <Steps.Status incomplete={step.icon} complete={<LuCheck />} />
            </Steps.Indicator>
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
    icon: <LuUser />,
    description: "Contact Details",
  },
  {
    value: "step-2",
    icon: <LuWallet />,
    description: "Payment",
  },
  {
    value: "step-3",
    icon: <LuCalendar />,
    description: "Book an Appointment",
  },
]
