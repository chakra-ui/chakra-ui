"use client"

import {
  Button,
  HStack,
  LocaleProvider,
  type TourStep,
  VStack,
  useTour,
} from "@chakra-ui/react"
import { Tour } from "compositions/ui/tour"

export const TourWithTranslations = () => (
  <LocaleProvider locale="ar-AE">
    <Demo />
  </LocaleProvider>
)

// useTour reads the direction from LocaleProvider, so call it inside one
const Demo = () => {
  const tour = useTour({
    steps,
    translations: {
      progressText: ({ current, total }) => `${current + 1} من ${total}`,
      close: "إغلاق الجولة",
    },
  })

  return (
    <VStack gap="4" alignItems="flex-start" dir="rtl">
      <Button size="sm" onClick={() => tour.start()}>
        ابدأ الجولة
      </Button>
      <HStack gap="3">
        <Button id="rtl-inbox" variant="outline" size="sm">
          البريد
        </Button>
        <Button id="rtl-settings" variant="outline" size="sm">
          الإعدادات
        </Button>
      </HStack>
      <Tour tour={tour} />
    </VStack>
  )
}

const steps: TourStep[] = [
  {
    id: "inbox",
    type: "tooltip",
    target: () => document.querySelector<HTMLElement>("#rtl-inbox"),
    title: "البريد الوارد",
    description: "تجد هنا كل رسائلك الجديدة.",
    actions: [{ label: "التالي", action: "next" }],
  },
  {
    id: "settings",
    type: "tooltip",
    target: () => document.querySelector<HTMLElement>("#rtl-settings"),
    title: "الإعدادات",
    description: "غيّر تفضيلاتك من هنا.",
    actions: [
      { label: "السابق", action: "prev" },
      { label: "تم", action: "dismiss" },
    ],
  },
]
