import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { usePrefersReducedMotion } from '../hooks'

type RevealProps = {
  children: ReactNode
  delay?: number
  as?: 'div' | 'li' | 'section' | 'header' | 'article'
  className?: string
}

export default function Reveal({ children, delay = 0, as = 'div', className = '' }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  const reduced = usePrefersReducedMotion()
  const visible = inView || reduced

  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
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
  }, [reduced])

  const Tag = as as 'div'

  return (
    <Tag
      ref={ref as RefObject<HTMLDivElement>}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
