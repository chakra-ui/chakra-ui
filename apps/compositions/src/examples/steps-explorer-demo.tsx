"use client"

import {
  Box,
  Button,
  ButtonGroup,
  Heading,
  Stack,
  Steps,
  Text,
} from "@chakra-ui/react"

export const StepsExplorerDemo = () => {
  return (
    <Stack maxW="md" gap="8">
      <Heading size="md">Onboarding Steps</Heading>

      <Steps.Root defaultValue="step-2" items={steps} orientation="vertical">
        <Stack gap="8">
          <Steps.List gap="6">
            {steps.map((step) => (
              <Box key={step.value} position="relative">
                <Steps.Item value={step.value}>
                  <Steps.Indicator />
                  <Steps.Title fontWeight="semibold">{step.title}</Steps.Title>
                  <Steps.Separator />
                </Steps.Item>

                <Box pl="10" mt="2">
                  <Steps.Content value={step.value}>
                    <Text color="gray.500">{step.description}</Text>
                  </Steps.Content>
                </Box>
              </Box>
            ))}
          </Steps.List>

          <Steps.CompletedContent>
            <Text mt="2" fontWeight="medium" color="green.600">
              ✅ All steps are complete! You're ready to go.
            </Text>
          </Steps.CompletedContent>

          <Box>
            <ButtonGroup
              size="sm"
              variant="outline"
              width="full"
              justifyContent="space-between"
            >
              <Steps.PrevTrigger asChild>
                <Button>Previous</Button>
              </Steps.PrevTrigger>
              <Steps.NextTrigger asChild>
                <Button>Next</Button>
              </Steps.NextTrigger>
            </ButtonGroup>
          </Box>
        </Stack>
      </Steps.Root>
    </Stack>
  )
}

const steps = [
  {
    value: "step-1",
    completed: true,
    title: "Create Account",
    description:
      "Sign up with your email and create a secure password. Make sure to verify your email address.",
  },
  {
    value: "step-2",
    title: "Profile Setup",
    description:
      "Add your personal details, profile picture, and preferences so we can tailor your experience.",
  },
  {
    value: "step-3",
    title: "Get Started",
    description:
      "Explore the dashboard, connect with others, and start using the features immediately.",
  },
]
