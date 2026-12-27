import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import CaseFigure from './CaseFigure'
import ClientPortal from './ClientPortal'
import Icon from './Icon'
import {
  CASE_CHALLENGES,
  CASE_LAYERS,
  CASE_METRICS,
  CASE_PAGES,
  CASE_STUDY,
  DEMO,
} from '../data/content'

/** The layer being read lights up its part of the portal beside it. */
function Layers() {
  const [active, setActive] = useState<string>(CASE_LAYERS[0].id)
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    // A thin band across the middle of the viewport: whichever layer crosses it is being read.
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting)
        if (entry) setActive((entry.target as HTMLElement).dataset.id ?? '')
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    for (const item of list.children) observer.observe(item)
    return () => observer.disconnect()
  }, [])

  return (
    <div id="architecture" className="mt-20 grid gap-x-14 lg:mt-28 lg:grid-cols-12">
      {/* Phones have no portal beside the text, so the layers collapse to a short list there. */}
      <ol className="border-b border-line lg:hidden">
        {CASE_LAYERS.map((layer) => (
          <li key={layer.id} className="border-t border-line">
            <details className="group/layer">
              <summary className="group flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <h3 className="text-2xl">{layer.title}</h3>
                <Icon name="plus" className="text-xl group-open/layer:rotate-45" />
              </summary>
              <p className="max-w-lg pb-6 text-body leading-relaxed text-ink-muted sm:text-base">{layer.detail}</p>
            </details>
          </li>
        ))}
      </ol>

      <ol ref={listRef} className="hidden lg:col-span-5 lg:block lg:py-[6vh]">
        {CASE_LAYERS.map((layer) => (
          <li
            key={layer.id}
            id={`layer-${layer.id}`}
            data-id={layer.id}
            className="border-t border-line py-10"
          >
            <h3
              className={`text-3xl transition-colors duration-500 ${
                active === layer.id ? '' : 'text-ink-faint'
              }`}
            >
              {layer.title}
            </h3>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-muted">{layer.detail}</p>
          </li>
        ))}
      </ol>

      <div className="hidden lg:col-span-7 lg:block">
        <figure className="sticky top-[calc(50vh-13rem)]">
          {/* Illustrates the text beside it, dimmed on purpose, so it is hidden from assistive tech. */}
          <div aria-hidden className="h-[25rem]">
            <ClientPortal client={DEMO.clients[0]} viewer="hr" highlight={active} />
          </div>
          <figcaption className="mt-5 text-small text-ink-faint">{CASE_STUDY.layersCaption}</figcaption>
        </figure>
      </div>
    </div>
  )
}

export default function CaseStudy() {
  return (
    <section id="case-study" data-dark className="section on-dark bg-panel" aria-labelledby="case-title">
      <div className="container-page">
        <header className="grid items-end gap-x-14 gap-y-8 lg:grid-cols-12">
          <h2 id="case-title" className="headline-section lg:col-span-7">
            {CASE_STUDY.title}
          </h2>
          <p className="text-xl leading-relaxed text-ink lg:col-span-5 lg:pb-2">{CASE_STUDY.lead}</p>
        </header>
        <p className="body-lg mt-10 max-w-2xl">{CASE_STUDY.intro}</p>

        <dl className="mt-16 border-b border-line lg:mt-24">
          {CASE_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="grid items-baseline gap-x-14 gap-y-2 border-t border-line py-6 sm:grid-cols-12 sm:py-7"
            >
              <dt className="text-2xl font-medium tracking-tightest sm:col-span-6 sm:text-4xl lg:col-span-5">
                {metric.value}
                {metric.suffix} {metric.label}
              </dt>
              <dd className="text-body leading-relaxed text-ink-muted sm:col-span-6 sm:text-base lg:col-span-7">
                {metric.meaning}
              </dd>
            </div>
          ))}
        </dl>

        <Layers />

        <ul className="mt-20 grid gap-x-14 gap-y-16 lg:mt-28 lg:grid-cols-2">
          {CASE_PAGES.map((page) => (
            <li key={page.slug} className="flex flex-col border-t border-line pt-8">
              <h3 className="text-2xl sm:text-3xl">{page.title}</h3>
              <p className="mt-4 max-w-lg text-body leading-relaxed text-ink-muted sm:text-base">{page.summary}</p>
              <div className="mb-8 mt-8"><CaseFigure slug={page.slug} /></div>
              <Link to={`/work/${page.slug}`} className="btn-ghost group mt-auto self-start">
                Read the case study
                <span className="sr-only">: {page.title}</span>
                <Icon name="right" />
              </Link>
            </li>
          ))}
        </ul>

        <details className="group/challenges mt-20 border-y border-line lg:mt-28">
          <summary className="group flex min-h-20 cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="text-2xl sm:text-3xl">{CASE_STUDY.challengesTitle}</h3>
            <Icon name="plus" className="text-2xl group-open/challenges:rotate-45" />
          </summary>
          <ul className="grid gap-x-10 gap-y-10 pb-12 pt-4 sm:grid-cols-2 lg:grid-cols-3">
            {CASE_CHALLENGES.map((item) => (
              <li key={item.title}>
                <h4 className="text-lead tracking-tight">{item.title}</h4>
                <p className="mt-2.5 text-body leading-relaxed text-ink-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  )
}
