import { Link, useParams } from 'react-router-dom'
import { CASE_SECTIONS } from 'virtual:case-sections'
import NotFound from './NotFound'
import CaseFigure from '../components/CaseFigure'
import Icon from '../components/Icon'
import PageHeader from '../components/PageHeader'
import { CASE_PAGES, PROFILE } from '../data/content'
import { useDocumentTitle } from '../hooks'

export default function CasePage() {
  const { slug } = useParams<{ slug: string }>()
  const index = CASE_PAGES.findIndex((item) => item.slug === slug)
  const page = CASE_PAGES[index]

  useDocumentTitle(`${page ? page.title : 'Page not found'} — ${PROFILE.name}`)

  if (!page) return <NotFound />

  const next = CASE_PAGES[(index + 1) % CASE_PAGES.length]

  return (
    <article className="page">
      <div className="container-page">
        <PageHeader
          back={{ to: '/#case-study', label: 'Employee Benefit Platform' }}
          title={page.title}
          intro={page.summary}
        />

        <div className="mt-14 grid gap-x-14 gap-y-10 border-t border-line pt-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <CaseFigure slug={page.slug} />
          </div>
          <dl className="space-y-5 lg:col-span-5">
            {page.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-small text-ink-muted">{fact.label}</dt>
                <dd className="mt-1 text-lead font-medium leading-snug tracking-tight">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-16 border-b border-line">
          {CASE_SECTIONS[page.slug].map((section) => (
            <section key={section.heading} className="grid gap-x-14 gap-y-4 border-t border-line py-10 lg:grid-cols-12">
              <h2 className="text-2xl lg:col-span-4">{section.heading}</h2>
              <div className="min-w-0 max-w-[66ch] space-y-5 text-lead leading-[1.7] text-ink-muted lg:col-span-8">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.list ? (
                  <ol className="list-decimal space-y-3 pl-6">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                ) : null}
                {section.code ? (
                  <figure>
                    <pre className="on-dark whitespace-pre-wrap break-words rounded-lg bg-panel p-5 font-mono text-ui leading-relaxed">
                      <code>{section.code.source}</code>
                    </pre>
                    <figcaption className="mt-3 text-small">{section.code.caption}</figcaption>
                  </figure>
                ) : null}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {next !== page ? (
            <Link to={`/work/${next.slug}`} className="btn-solid group h-auto min-h-11 py-2.5">
              Next: {next.title}
              <Icon name="right" />
            </Link>
          ) : null}
          <Link to="/#contact" className="btn-ghost">
            Get in touch
          </Link>
        </div>
      </div>
    </article>
  )
}
