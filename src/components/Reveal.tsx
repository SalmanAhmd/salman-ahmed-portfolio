import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { usePrefersReducedMotion } from '../hooks'

type RevealProps = {
  children: ReactNode
  delay?: number
  as?: 'div' | 'li' | 'section' | 'header' | 'article'
  className?: string
  /** Animate on first paint with CSS only, for above-the-fold content that must not wait for JS. */
  immediate?: boolean
  id?: string
}

export default function Reveal({ children, delay = 0, as = 'div', className = '', immediate = false, id }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  const reduced = usePrefersReducedMotion()
  const visible = inView || reduced

  useEffect(() => {
    const el = ref.current
    if (!el || reduced || immediate) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [reduced, immediate])

  const Tag = as as 'div'

  if (immediate) {
    return (
      <Tag id={id} className={`animate-fade-up ${className}`} style={{ animationDelay: `${delay}ms` }}>
        {children}
      </Tag>
    )
  }

  return (
    <Tag
      id={id}
      ref={ref as RefObject<HTMLDivElement>}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
