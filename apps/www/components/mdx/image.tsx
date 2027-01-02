"use client"

/* eslint-disable jsx-a11y/alt-text */
import { chakra } from "@chakra-ui/react"
import Image, { type ImageProps } from "next/image"

interface ImgProps extends ImageProps {
  marginTop?: string
  aspectRatio?: string
}

export const Img = (props: ImgProps) => {
  const { height, marginTop = "1.7em", aspectRatio, ...rest } = props
  return (
    <chakra.div
      height={height}
      aspectRatio={aspectRatio}
      css={{
        overflow: "hidden",
        position: "relative",
        marginTop,
        marginBottom: "1.7em",
        borderRadius: "lg",
        boxShadow: "inset",
      }}
    >
      <Image {...rest} />
    </chakra.div>
  )
}
