import Icon from './Icon'
import SectionHeading from './SectionHeading'
import { PROJECTS, SECTION_COPY, type Project } from '../data/content'

const LINKS = [
  ['href', 'Visit'],
  ['repo', 'Source code'],
  ['demo', 'Watch demo'],
  ['doc', 'Read document'],
] as const satisfies readonly (readonly [keyof Project, string])[]

function facts(project: Project): string[] {
  const how = project.aiAssisted ? 'AI-assisted build' : project.fromScratch ? 'Built from scratch' : ''
  return [project.subtitle, project.status, how].filter(Boolean)
}

function ProjectText({ project }: { project: Project }) {
  const links = LINKS.filter(([key]) => project[key])

  return (
    <>
      <h3 className="text-3xl sm:text-4xl">{project.title}</h3>
      <ul className="mt-2 flex flex-wrap gap-x-4 text-body text-ink-muted">
        {facts(project).map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
      <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-ink-muted sm:text-lead">{project.solution}</p>

      {links.length ? (
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
          {links.map(([key, label]) => (
            <li key={key}>
              <a
                href={project[key] as string}
                target="_blank"
                rel="noreferrer"
                className="group link-underline inline-flex min-h-9 items-center gap-1.5 text-body font-medium"
              >
                {label}
                <span className="sr-only">: {project.title}</span>
                <Icon name="out" />
              </a>
            </li>
          ))}
        </ul>
      ) : null}

      <details className="group/more mt-5 border-t border-line">
        <summary className="group flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-body font-medium [&::-webkit-details-marker]:hidden">
          <span>
            Why and how<span className="sr-only">: {project.title}</span>
          </span>
          <Icon name="plus" className="text-lg group-open/more:rotate-45" />
        </summary>
        <dl className="space-y-5 pb-6 pt-1">
          {(
            [
              ['Problem', project.problem],
              ['Engineering challenge', project.challenge],
              ['Outcome', project.outcome],
              ['Technology', project.stack.join(', ')],
            ] as const
          ).map(([term, value]) => (
            <div key={term}>
              <dt className="text-body font-medium">{term}</dt>
              <dd className="mt-1 max-w-[65ch] text-body leading-relaxed text-ink-muted">{value}</dd>
            </div>
          ))}
        </dl>
      </details>
    </>
  )
}

/** The platform project is told in full by the case study section above, so it isn't repeated here. */
const CASE_STUDY_PROJECT_ID = 'ebp'

export default function Work() {
  const projects = PROJECTS.filter((project) => project.id !== CASE_STUDY_PROJECT_ID)
  const pictured = projects.filter((project) => project.image)
  const rest = projects.filter((project) => !project.image)

  return (
    <section id="work" className="section border-t border-line" aria-labelledby="work-title">
      <div className="container-page">
        <SectionHeading id="work-title" title={SECTION_COPY.work.title} intro={SECTION_COPY.work.intro} />

        <ul className="space-y-20 lg:space-y-28">
          {pictured.map((project, i) => (
            <li key={project.id} className="grid items-start gap-x-14 gap-y-8 lg:grid-cols-12">
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                tabIndex={-1}
                aria-hidden
                className={`group block overflow-hidden rounded-xl border border-line bg-paper-raised lg:col-span-7 ${
                  i % 2 ? 'lg:order-last' : ''
                }`}
              >
                <img
                  src={project.image}
                  alt=""
                  width={1600}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.015]"
                />
              </a>
              <div className="lg:col-span-5">
                <ProjectText project={project} />
              </div>
            </li>
          ))}
        </ul>

        <ul className="mt-20 grid gap-x-14 gap-y-16 border-t border-line pt-12 lg:mt-28 lg:grid-cols-2">
          {rest.map((project) => (
            <li key={project.id}>
              <ProjectText project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
