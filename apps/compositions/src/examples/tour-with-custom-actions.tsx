"use client"

import {
  Button,
  Card,
  HStack,
  Image,
  SimpleGrid,
  Text,
  useTour,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef } from "react"

export const TourWithCustomActions = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const tour = useTour({
    steps: [
      {
        id: "choose",
        type: "dialog",
        title: "What brings you here?",
        description: "Each answer takes you to a different step.",
        actions: [
          { label: "Just browsing", action: ({ goto }) => goto("deals") },
          { label: "Ready to buy", action: ({ goto }) => goto("cart") },
        ],
      },
      {
        id: "deals",
        type: "tooltip",
        target: target("deals"),
        title: "Today's deals",
        description: "Prices drop here every morning.",
        actions: [{ label: "Done", action: "dismiss" }],
      },
      {
        id: "cart",
        type: "tooltip",
        target: target("cart"),
        title: "Check out fast",
        description: "Your cart is saved for when you come back.",
        actions: [{ label: "Done", action: "dismiss" }],
      },
    ],
  })

  return (
    <Card.Root ref={ref}>
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title data-tour="deals">Today's deals</Card.Title>
        <HStack>
          <Button size="sm" variant="outline" onClick={() => tour.start()}>
            Take the tour
          </Button>
          <Button size="sm" data-tour="cart">
            Cart (2)
          </Button>
        </HStack>
      </Card.Header>
      <Card.Body>
        <SimpleGrid columns={2} gap="4">
          {products.map((product) => (
            <div key={product.name}>
              <Image src={product.image} alt={product.name} rounded="l2" />
              <Text mt="2">{product.name}</Text>
              <Text fontWeight="semibold">{product.price}</Text>
            </div>
          ))}
        </SimpleGrid>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}

const products = [
  {
    name: "Wireless headphones",
    price: "$89",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
  },
  {
    name: "Smart watch",
    price: "$149",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
  },
]
