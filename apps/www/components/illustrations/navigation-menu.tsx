// illustration-ref: menu
import { createComponent } from "./create-component"

export const NavigationMenuAnatomy = createComponent((props) => {
  const { palette, ...rest } = props
  return (
    <svg
      width={400}
      height={300}
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <rect x={53} y={53} width={294} height={45} rx={6} fill={palette[2]} />
      <rect x={71} y={71} width={64} height={9} rx={4.5} fill={palette[15]} />
      <rect x={168} y={71} width={64} height={9} rx={4.5} fill={palette[3]} />
      <rect x={265} y={71} width={64} height={9} rx={4.5} fill={palette[3]} />
      <rect x={53} y={111} width={294} height={136} rx={6} fill={palette[3]} />
      <rect x={67} y={125} width={110} height={108} rx={4} fill={palette[5]} />
      <rect
        x={197}
        y={142}
        width={120}
        height={9}
        rx={4.5}
        fill={palette[15]}
      />
      <rect x={197} y={175} width={90} height={9} rx={4.5} fill={palette[15]} />
      <rect
        x={197}
        y={208}
        width={110}
        height={9}
        rx={4.5}
        fill={palette[15]}
      />
    </svg>
  )
})
