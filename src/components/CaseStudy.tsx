import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Reveal from './Reveal'
import { CASE_CHALLENGES, CASE_LAYERS, CASE_PAGES, CASE_METRICS, CASE_STUDY, SECTION_NUMBERS } from '../data/content'
import { useCounter, useInView } from '../hooks'

function Metric({
  value,
  suffix,
  label,
  meaning,
  active,
}: {
  value: number
  suffix: string
  label: string
  meaning: string
  active: boolean
}) {
  const count = useCounter(value, active, 1200)

  return (
    <div className="border-t border-line-dark pt-5">
      <div className="flex items-baseline gap-1">
        <span className="tabular text-4xl font-medium tracking-tightest text-white sm:text-5xl">
          {count}
        </span>
        <span className="text-2xl font-medium text-white/55 sm:text-3xl">{suffix}</span>
      </div>
      <p className="label mt-2 text-white/70">{label}</p>
      <p className="mt-3 text-ui leading-relaxed text-white/60">{meaning}</p>
    </div>
  )
}

function layerIndexFromHash(hash: string): number {
  return CASE_LAYERS.findIndex((item) => `#layer-${item.id}` === hash)
}

export default function CaseStudy() {
  const [metricsRef, metricsInView] = useInView<HTMLDivElement>()
  const [activeLayer, setActiveLayer] = useState(1)
  const { hash } = useLocation()
  const [seenHash, setSeenHash] = useState(hash)

  // Hero figure links arrive as /#layer-<id> and select that layer. In-page
  // clicks change the hash after hydration and are handled during render.
  if (hash !== seenHash) {
    setSeenHash(hash)
    const index = layerIndexFromHash(hash)
    if (index >= 0) setActiveLayer(index)
  }

  // A full page load with a layer hash: select it after hydration so the
  // prerendered markup still matches the first client render.
  useEffect(() => {
    const index = layerIndexFromHash(window.location.hash)
    if (index < 0) return
    const frame = requestAnimationFrame(() => setActiveLayer(index))
    return () => cancelAnimationFrame(frame)
  }, [])

  const layer = CASE_LAYERS[activeLayer]

  return (
    <section id="case-study" className="section relative bg-panel text-white" aria-labelledby="case-title">
      <div aria-hidden className="grid-bg-dark pointer-events-none absolute inset-0 opacity-[0.35] [background-size:84px_84px]" />

      <div className="container-page relative">
        <header className="mb-14 sm:mb-20">
          <Reveal className="section-index">
            <span className="tabular text-accent-soft">{SECTION_NUMBERS.caseStudy}</span>
            <span className="text-white/60">{CASE_STUDY.label}</span>
          </Reveal>

          <Reveal delay={80}>
            <h2 id="case-title" className="headline-xl mt-6 max-w-[14ch]">
              {CASE_STUDY.title}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60 sm:text-xl">
              {CASE_STUDY.lead}
            </p>
          </Reveal>

          <Reveal delay={140}>
            <p className="measure mt-8 text-body leading-relaxed text-white/60">
              {CASE_STUDY.intro}
            </p>
          </Reveal>
        </header>

        <div ref={metricsRef} className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {CASE_METRICS.map((metric, i) => (
            <Reveal key={metric.label} delay={i * 90}>
              <Metric {...metric} active={metricsInView} />
            </Reveal>
          ))}
        </div>

        {/* ---------------- interactive architecture ---------------- */}
        <div id="architecture" className="mt-20 grid gap-6 lg:mt-28 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="label mb-6 text-white/60">Architecture · select a layer</p>
            </Reveal>

            <ul className="space-y-2">
              {CASE_LAYERS.map((item, i) => {
                const isActive = i === activeLayer
                return (
                  <Reveal as="li" key={item.id} delay={i * 50} id={`layer-${item.id}`}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveLayer(i)}
                      onFocus={() => setActiveLayer(i)}
                      onClick={() => setActiveLayer(i)}
                      aria-pressed={isActive}
                      className={`flex w-full items-center gap-4 rounded-lg border px-4 py-3.5 text-left transition-all duration-300 ease-out-expo ${
                        isActive
                          ? 'border-accent/60 bg-accent/[0.08]'
                          : 'border-line-dark bg-panel-raised hover:border-white/20'
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`h-6 w-[3px] rounded-full transition-colors duration-300 ${
                          isActive ? 'bg-accent' : 'bg-white/15'
                        }`}
                      />
                      <span className="flex-1">
                        <span className="block text-body font-medium tracking-tight text-white sm:text-base">
                          {item.title}
                        </span>
                      </span>
                      <span className="label text-white/55">
                        {item.meta}
                      </span>
                      <span
                        aria-hidden
                        className={`font-mono text-label transition-colors duration-300 ${
                          isActive ? 'text-accent-soft' : 'text-white/55'
                        }`}
                      >
                        {`0${i + 1}`}
                      </span>
                    </button>
                    {i < CASE_LAYERS.length - 1 ? (
                      <div aria-hidden className="flex justify-start pl-[26px]">
                        <svg width="12" height="16" viewBox="0 0 12 16" className="text-white/20">
                          <path
                            d="M6 0v12m0 0l-4-4m4 4l4-4"
                            stroke="currentColor"
                            strokeWidth="1.2"
                            fill="none"
                          />
                        </svg>
                      </div>
                    ) : null}
                  </Reveal>
                )
              })}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2 lg:hidden">
              {CASE_STUDY.stack.map((chip) => (
                <span
                  key={chip}
                  className="rounded-md border border-line-dark px-2.5 py-1 font-mono text-label text-white/60"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* On mobile this column dissolves (contents) so the detail card becomes
              a direct grid item: shown first and pinned under the nav while the
              layer list scrolls, so a selection is visible without scrolling. */}
          <div className="max-lg:contents lg:col-span-6">
            <div className="max-lg:sticky max-lg:top-[calc(var(--nav-h)+8px)] max-lg:z-10 max-lg:order-first lg:sticky lg:top-[calc(var(--nav-h)+32px)]">
              <Reveal delay={120}>
                <div
                  className="rounded-lg border border-line-dark bg-panel-raised p-4 max-lg:h-60 max-lg:overflow-y-auto max-lg:shadow-[0_12px_24px_-12px_rgba(0,0,0,0.6)] sm:p-8"
                  role="region"
                  aria-label="Layer detail"
                  aria-live="polite"
                  // Below lg the card has a fixed height and scrolls, so keyboard users must be able to focus it.
                  // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
                  tabIndex={0}
                >
                  <div className="flex items-center justify-between">
                    <span className="label text-white/55">Layer detail</span>
                    <span className="label tabular text-accent-soft">
                      {`0${activeLayer + 1} / 0${CASE_LAYERS.length}`}
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl font-medium tracking-tightest text-white sm:text-3xl">
                    {layer.title}
                  </h3>
                  <div className="mt-4 h-px w-10 bg-accent" aria-hidden />
                  <p className="mt-5 text-body leading-relaxed text-white/60 sm:text-base">
                    {layer.detail}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={180}>
                <div className="mt-6 hidden flex-wrap gap-2 lg:flex">
                  {CASE_STUDY.stack.map(
                    (chip) => (
                      <span
                        key={chip}
                        className="rounded-md border border-line-dark px-2.5 py-1 font-mono text-label text-white/60"
                      >
                        {chip}
                      </span>
                    ),
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* ---------------- case study pages ---------------- */}
        <div className="mt-20 lg:mt-28">
          <Reveal className="section-index">
            <span className="text-white/60">In depth</span>
          </Reveal>
          <ul className="grid gap-4 md:grid-cols-2">
            {CASE_PAGES.map((page, i) => (
              <Reveal as="li" key={page.slug} delay={i * 70}>
                <Link
                  to={`/work/${page.slug}`}
                  className="group flex h-full flex-col rounded-lg border border-line-dark bg-panel-raised p-6 transition-colors duration-300 hover:border-accent/60"
                >
                  <h3 className="text-xl font-medium tracking-tightest text-white">{page.title}</h3>
                  <p className="mt-3 flex-1 text-small leading-relaxed text-white/60">{page.summary}</p>
                  <span className="label mt-6 text-accent-soft">
                    Read the case study <span aria-hidden>→</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* ---------------- challenges ---------------- */}
        <div className="mt-20 lg:mt-28">
          <Reveal className="section-index">
            <span className="text-white/60">Engineering challenges</span>
          </Reveal>

          <ul className="grid gap-x-10 md:grid-cols-2">
            {CASE_CHALLENGES.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 2) * 70} className="group">
                <div className="h-full border-t border-line-dark py-6 transition-colors duration-300 hover:border-accent/50">
                  <div className="flex items-start gap-4">
                    <span className="label tabular pt-1 text-white/55 transition-colors group-hover:text-accent-soft">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="text-lead font-medium tracking-tight text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-small leading-relaxed text-white/60">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
