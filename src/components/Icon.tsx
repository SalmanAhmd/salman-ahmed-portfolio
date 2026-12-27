const PATHS = {
  right: 'M3 8h10M9 4l4 4-4 4',
  left: 'M13 8H3M7 4 3 8l4 4',
  down: 'M8 3v10M4 9l4 4 4-4',
  up: 'M8 13V3M4 7l4-4 4 4',
  out: 'M4.5 11.5l7-7M5.5 4.5h6v6',
  plus: 'M8 3v10M3 8h10',
} as const

const NUDGE = {
  right: 'group-hover:translate-x-0.5',
  left: 'group-hover:-translate-x-0.5',
  down: 'group-hover:translate-y-0.5',
  up: 'group-hover:-translate-y-0.5',
  out: 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
  plus: '',
} as const

/** One icon set for the whole site. Arrows nudge in their direction when the parent `group` is hovered. */
export default function Icon({ name, className = '' }: { name: keyof typeof PATHS; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 transition-transform duration-300 ease-out-expo ${NUDGE[name]} ${className}`}
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
