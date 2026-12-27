import type { ReactNode } from 'react'

type Props = {
  id: string
  title: ReactNode
  intro?: string
  /** The Experience section uses the larger display size. */
  size?: 'lg' | 'xl'
}

/** Title on the left, intro in the right-hand column on wide screens. */
export default function SectionHeading({ id, title, intro, size = 'lg' }: Props) {
  return (
    <header className="mb-12 grid items-end gap-x-14 gap-y-6 sm:mb-16 lg:grid-cols-12">
      <h2 id={id} className={`${size === 'xl' ? 'headline-section' : 'headline-lg'} lg:col-span-7`}>
        {title}
      </h2>
      {intro ? <p className="body-lg max-w-xl lg:col-span-5 lg:pb-1">{intro}</p> : null}
    </header>
  )
}
