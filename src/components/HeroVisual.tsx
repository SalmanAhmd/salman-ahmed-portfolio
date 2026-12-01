import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CASE_LAYERS, HERO_FIGURE } from '../data/content'
import { usePointer, usePrefersReducedMotion } from '../hooks'

/**
 * The case study's real architecture, drawn as the hero figure. Each layer
 * links into the case study and selects that layer there.
 */
export default function HeroVisual() {
  const [ref, rawPos] = usePointer<HTMLElement>()
  const [hovering, setHovering] = useState(false)
  const reduced = usePrefersReducedMotion()
  const pos = reduced ? { x: 0, y: 0 } : rawPos

  return (
    <figure
      ref={ref}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      className="relative overflow-hidden rounded-2xl border border-line-dark bg-panel p-5 sm:p-7"
      style={{ boxShadow: '0 30px 60px -40px rgba(10,11,14,0.55)' }}
    >
      <div aria-hidden className="grid-bg-dark pointer-events-none absolute inset-0 opacity-50 [background-size:36px_36px]" />

      {/* cursor light */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: hovering && !reduced ? 1 : 0,
          background: `radial-gradient(340px circle at ${((pos.x + 1) / 2) * 100}% ${
            ((pos.y + 1) / 2) * 100
          }%, color-mix(in oklab, var(--color-accent) 16%, transparent), transparent 65%)`,
        }}
      />

      <figcaption className="relative mb-5 label text-white/55">{HERO_FIGURE.caption}</figcaption>

      <ol className="relative">
        <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-px bg-panel-wire" />
        {CASE_LAYERS.map((layer, i) => (
          <li key={layer.id} className="relative py-1">
            <Link
              to={`/#layer-${layer.id}`}
              className="group/layer relative flex min-h-12 items-center gap-4 rounded-lg border border-transparent py-2 pl-[13px] pr-3 transition-colors duration-300 ease-out-expo hover:border-line-dark hover:bg-panel-raised focus-visible:border-line-dark focus-visible:bg-panel-raised"
            >
              <span
                aria-hidden
                className="relative z-10 h-3 w-3 shrink-0 rounded-full border-2 border-panel bg-panel-node transition-colors duration-300 group-hover/layer:bg-accent group-focus-visible/layer:bg-accent"
              />
              <span className="min-w-0 flex-1">
                <span className="block text-ui font-medium text-white/90 transition-colors group-hover/layer:text-white">
                  {layer.title}
                </span>
                <span className="mt-0.5 block font-mono text-label text-panel-caption transition-colors group-hover/layer:text-accent-soft">
                  {layer.meta}
                </span>
              </span>
              <span aria-hidden className="label tabular text-white/55">
                {String(i + 1).padStart(2, '0')}
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <p className="relative mt-4 label text-white/55">{HERO_FIGURE.hint}</p>
    </figure>
  )
}
