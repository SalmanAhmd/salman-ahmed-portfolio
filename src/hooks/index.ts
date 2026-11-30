import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function subscribeReducedMotion(onChange: () => void): () => void {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

/** `false` during prerender/hydration, then the live media-query value. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  )
}

export function useInView<T extends HTMLElement>({
  rootMargin = '0px 0px -12% 0px',
  threshold = 0.15,
}: { rootMargin?: string; threshold?: number } = {}): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin, threshold },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin, threshold])

  return [ref, inView]
}

/** Normalized pointer position (-1..1) within an element, for subtle parallax. */
export function usePointer<T extends HTMLElement>(): [
  RefObject<T | null>,
  { x: number; y: number },
] {
  const ref = useRef<T>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let frame = 0
    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const y = ((event.clientY - rect.top) / rect.height) * 2 - 1
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setPos({ x, y }))
    }
    const onLeave = () => setPos({ x: 0, y: 0 })

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return [ref, pos]
}

/**
 * Counts up to `target` once `active` turns true. Starts at `target` so the
 * prerendered HTML (and crawlers, link previews, no-JS readers) show the real
 * number; the count-up restarts from 0 only when it is about to animate.
 */
export function useCounter(target: number, active: boolean, duration = 1400): number {
  const [value, setValue] = useState(target)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!active || reduced) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(target * eased))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, active, duration, reduced])

  return value
}

export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const doc = document.documentElement
        const max = doc.scrollHeight - doc.clientHeight
        setProgress(max > 0 ? doc.scrollTop / max : 0)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return progress
}

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title
  }, [title])
}

const NO_KEY = Symbol('no-key')

/**
 * Tracks which section is currently in view. `key` should change whenever the
 * underlying sections are (re)mounted — e.g. the route pathname — otherwise the
 * observer keeps holding detached nodes after navigating away and back.
 */
export function useActiveSection(ids: readonly string[], key?: unknown): string {
  // Nothing is active until the observer reports a visible section.
  const [active, setActive] = useState<{ key: unknown; id: string }>({ key: NO_KEY, id: '' })
  // Depend on the ids' contents, not the array's identity, so an inline array
  // literal doesn't rebuild the observer on every render.
  const idList = ids.join(' ')

  useEffect(() => {
    const sections = idList
      .split(' ')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive({ key, id: visible.target.id })
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.25, 0.5] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [idList, key])

  // An id observed under a previous key (e.g. another route) is stale.
  return active.key === key ? active.id : ''
}
