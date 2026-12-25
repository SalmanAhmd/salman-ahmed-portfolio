import { Link, useParams } from 'react-router-dom'
import NotFound from './NotFound'
import Reveal from '../components/Reveal'
import { CASE_PAGES, PROFILE } from '../data/content'
import { useDocumentTitle } from '../hooks'

const backLink = (
  <Link to="/#case-study" className="link-underline link-mono">
    <span aria-hidden>←</span> Case study
  </Link>
)

export default function CasePage() {
  const { slug } = useParams<{ slug: string }>()
  const page = CASE_PAGES.find((item) => item.slug === slug)

  useDocumentTitle(`${page ? page.title : 'Page not found'} — ${PROFILE.name}`)

  if (!page) return <NotFound />

  return (
    <article className="section pt-[calc(var(--nav-h)+56px)]">
      <div className="container-page">
        {backLink}

        <header className="mt-10 max-w-3xl">
          <p className="label">Case study · {PROFILE.company}</p>
          <h1 className="headline-lg mt-5">{page.title}</h1>
          <p className="body-lg mt-6">{page.summary}</p>
        </header>

        <dl className="mt-12 grid gap-x-8 gap-y-6 border-y border-line py-8 sm:grid-cols-2">
          {page.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="label">{fact.label}</dt>
              <dd className="mt-2 text-lead font-medium tracking-tight">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="max-w-2xl">
          {page.sections.map((section) => (
            <Reveal as="section" key={section.heading} className="mt-12">
              <h2 className="text-2xl font-medium tracking-tightest">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-lead leading-relaxed text-ink-muted">
                  {paragraph}
                </p>
              ))}
              {section.list ? (
                <ol className="mt-4 list-decimal space-y-3 pl-6 text-lead leading-relaxed text-ink-muted">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              ) : null}
              {section.code ? (
                <figure className="mt-6">
                  <pre
                    className="whitespace-pre-wrap break-words rounded-lg bg-panel p-5 font-mono text-ui leading-relaxed text-white/85"
                  >
                    <code>{section.code.source}</code>
                  </pre>
                  <figcaption className="mt-3 text-small text-ink-muted">{section.code.caption}</figcaption>
                </figure>
              ) : null}
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-8">
          {backLink}
          <Link to="/#contact" className="link-underline link-mono">
            Get in touch <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
