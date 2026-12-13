"use client"

import {
  Button,
  Card,
  HStack,
  LocaleProvider,
  Stat,
  useTour,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"
import { useRef } from "react"

export const TourWithTranslations = () => (
  <LocaleProvider locale="ar-AE">
    <BankApp />
  </LocaleProvider>
)

// useTour reads the direction from LocaleProvider, so call it inside one
const BankApp = () => {
  const ref = useRef<HTMLDivElement>(null)
  const target = (id: string) => () =>
    ref.current?.querySelector<HTMLElement>(`[data-tour="${id}"]`) ?? null

  const tour = useTour({
    translations: {
      progressText: ({ current, total }) => `${current + 1} من ${total}`,
      close: "إغلاق الجولة",
    },
    steps: [
      {
        id: "balance",
        type: "tooltip",
        target: target("balance"),
        title: "رصيدك",
        description: "يتحدث رصيدك فور وصول أي دفعة.",
        actions: [{ label: "التالي", action: "next" }],
      },
      {
        id: "transfer",
        type: "tooltip",
        target: target("transfer"),
        title: "تحويل الأموال",
        description: "أرسل المال إلى أي حساب في ثوانٍ.",
        actions: [
          { label: "السابق", action: "prev" },
          { label: "تم", action: "dismiss" },
        ],
      },
    ],
  })

  return (
    <Card.Root ref={ref} dir="rtl">
      <Card.Header flexDirection="row" justifyContent="space-between">
        <Card.Title>الحساب الجاري</Card.Title>
        <Button size="sm" variant="outline" onClick={() => tour.start()}>
          ابدأ الجولة
        </Button>
      </Card.Header>
      <Card.Body>
        <HStack justify="space-between">
          <Stat.Root data-tour="balance">
            <Stat.Label>الرصيد المتاح</Stat.Label>
            <Stat.ValueText>٢٤٬٨٥٠ د.إ</Stat.ValueText>
          </Stat.Root>
          <Button size="sm" data-tour="transfer">
            تحويل
          </Button>
        </HStack>
      </Card.Body>
      <Tour tour={tour} />
    </Card.Root>
  )
}
