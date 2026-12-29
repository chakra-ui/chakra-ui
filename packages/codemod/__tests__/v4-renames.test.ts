import { describe, expect, test } from "vitest"
import transform from "../src/transforms/v4/renames"
import { applyTransform, applyTransformMultiple } from "./test-utils"

describe("v4/renames", () => {
  test("renames parts, props and part types", async () => {
    const source = `
import { Carousel as C, FileUpload, FloatingPanel, PinInput } from "@chakra-ui/react"
type Props = C.ItemGroupProps
const Delete = FileUpload.ItemDeleteTrigger
const App = () => (
  <>
    <C.Root slideCount={5} autoplay={{ delay: 2000 }}>
      <C.ItemGroup flex="1"><C.Item index={0} /></C.ItemGroup>
    </C.Root>
    <PinInput.Root type="alphanumeric"><PinInput.Input type="text" /></PinInput.Root>
    <FloatingPanel.ResizeTriggers axes={["s", "e"]} />
  </>
)`
    expect(await applyTransform(transform, source)).toMatchInlineSnapshot(`
      "import {
        Carousel as C,
        FileUpload,
        FloatingPanel,
        PinInput,
      } from '@chakra-ui/react'
      type Props = C.ViewportProps
      const Delete = FileUpload.ItemRemoveTrigger
      const App = () => (
        <>
          <C.Root count={5} autoPlay={{ delay: 2000 }}>
            <C.Viewport flex="1">
              <C.Item index={0} />
            </C.Viewport>
          </C.Root>
          <PinInput.Root validationType="alphanumeric">
            <PinInput.Input type="text" />
          </PinInput.Root>
          <FloatingPanel.ResizeTriggers placements={['s', 'e']} />
        </>
      )
      "
    `)
  })

  test("renames flat imports and their usages", async () => {
    const source = `
import { CarouselItemGroup, CarouselRoot, TagsInputItemDeleteTrigger as Remove, type CarouselItemGroupProps } from "@chakra-ui/react/carousel"
const Slides = (props: CarouselItemGroupProps) => <CarouselRoot slideCount={2}><CarouselItemGroup {...props} /><Remove /></CarouselRoot>`
    expect(await applyTransform(transform, source)).toMatchInlineSnapshot(`
      "import {
        CarouselViewport,
        CarouselRoot,
        TagsInputItemRemoveTrigger as Remove,
        type CarouselViewportProps,
      } from '@chakra-ui/react/carousel'
      const Slides = (props: CarouselViewportProps) => (
        <CarouselRoot count={2}>
          <CarouselViewport {...props} />
          <Remove />
        </CarouselRoot>
      )
      "
    `)
  })

  test("keeps the names other files import", async () => {
    const source = `
import { CarouselItemGroup, FileUploadItemDeleteTrigger } from "@chakra-ui/react"
export { CarouselItemGroup }
export { TagsInputItemDeleteTrigger } from "@chakra-ui/react"
export const parts = { FileUploadItemDeleteTrigger }`
    expect(await applyTransform(transform, source)).toMatchInlineSnapshot(`
      "import {
        CarouselViewport as CarouselItemGroup,
        FileUploadItemRemoveTrigger as FileUploadItemDeleteTrigger,
      } from '@chakra-ui/react'
      export { CarouselItemGroup }
      export { TagsInputItemRemoveTrigger as TagsInputItemDeleteTrigger } from '@chakra-ui/react'
      export const parts = { FileUploadItemDeleteTrigger }
      "
    `)
  })

  test("keeps the old local name when the new one is taken", async () => {
    const source = `
import { CarouselItemGroup, type CarouselItemGroupProps } from "@chakra-ui/react"
export const CarouselViewport = (props: CarouselItemGroupProps) => <CarouselItemGroup {...props} />`
    expect(await applyTransform(transform, source)).toMatchInlineSnapshot(`
      "import {
        CarouselViewport as CarouselItemGroup,
        type CarouselViewportProps,
      } from '@chakra-ui/react'
      export const CarouselViewport = (props: CarouselViewportProps) => (
        <CarouselItemGroup {...props} />
      )
      "
    `)
  })

  test("renames hook options", async () => {
    const source = `
import { useCarousel, usePinInput, useTagsInput } from "@chakra-ui/react"
const a = useCarousel({ slideCount, autoplay: true })
const b = usePinInput({ type: "numeric", sanitizeValue(value) { return value } })
const c = useTagsInput(options)`
    expect(await applyTransform(transform, source)).toMatchInlineSnapshot(`
      "import { useCarousel, usePinInput, useTagsInput } from '@chakra-ui/react'
      const a = useCarousel({ count: slideCount, autoPlay: true })
      const b = usePinInput({
        validationType: 'numeric',
        normalizeValue(value) {
          return value
        },
      })
      const c = useTagsInput(options)
      "
    `)
  })

  test("leaves other components alone", async () => {
    const source = `import { Input, Slider } from '@chakra-ui/react'
import { Carousel, PinInput } from './ui'
const App = () => (
  <Carousel.Root slideCount={5}>
    <Carousel.ItemGroup />
    <PinInput.Root type="numeric" />
    <Input type="email" defaultValue="a" />
    <Slider.Root defaultValue={[1]} />
  </Carousel.Root>
)
`
    expect(await applyTransform(transform, source)).toBe(source)
  })

  test("keeps both props when the new one is already set", async () => {
    const source = `import { Progress } from '@chakra-ui/react'
const App = () => <Progress.Root defaultValue={20} value={value} />
`
    expect(await applyTransform(transform, source)).toBe(source)
  })

  test("is idempotent", async () => {
    const source = `
import { Carousel } from "@chakra-ui/react"
const App = () => <Carousel.Root slideCount={5}><Carousel.ItemGroup /></Carousel.Root>`
    expect(await applyTransformMultiple(transform, source)).toBe(
      await applyTransform(transform, source),
    )
  })
})
