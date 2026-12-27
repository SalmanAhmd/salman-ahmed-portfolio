import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'

type Props = {
  title: string
  intro?: string
  back?: { to: string; label: string }
  meta?: string
  children?: ReactNode
}

/** Top of every page except Home. */
export default function PageHeader({ title, intro, back, meta, children }: Props) {
  return (
    <header>
      {back ? (
        <Link to={back.to} className="group link-quiet mb-8">
          <Icon name="left" />
          {back.label}
        </Link>
      ) : null}
      <h1 className="headline-lg max-w-[22ch] sm:max-w-4xl">{title}</h1>
      {intro ? <p className="body-lg mt-6 max-w-2xl">{intro}</p> : null}
      {meta ? <p className="mt-6 text-body text-ink-muted">{meta}</p> : null}
      {children}
    </header>
  )
}
