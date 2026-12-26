// illustration-ref: popover
import { createComponent } from "./create-component"

export const TourAnatomy = createComponent((props) => {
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
      <rect x={138} y={55} width={123} height={40} rx={8} fill={palette[5]} />
      <rect x={164} y={70} width={71} height={10} rx={5} fill={palette[3]} />
      <path
        d="M198.586 102.414C199.367 101.633 200.633 101.633 201.414 102.414L211 112H189L198.586 102.414Z"
        fill={palette[3]}
      />
      <rect x={53} y={112} width={294} height={135} rx={6} fill={palette[3]} />
      <rect x={71} y={132} width={96} height={9} rx={4.5} fill={palette[15]} />
      <rect x={71} y={159} width={230} height={9} rx={4.5} fill={palette[5]} />
      <circle cx={76} cy={217} r={5} fill={palette[15]} />
      <circle cx={94} cy={217} r={5} fill={palette[5]} />
      <circle cx={112} cy={217} r={5} fill={palette[5]} />
      <rect x={254} y={203} width={72} height={29} rx={4} fill={palette[15]} />
    </svg>
  )
})
