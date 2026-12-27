import Icon from './Icon'
import SectionHeading from './SectionHeading'
import { CAREER_LADDER, EXPERIENCE_POINTS, JOURNEY, PROFILE, SECTION_COPY } from '../data/content'

/** Group milestones under the last stated year, so undated rows sit with their period instead of showing a blank year. */
const TIMELINE = JOURNEY.reduce<{ year: string; items: (typeof JOURNEY)[number][] }[]>((groups, item) => {
  if (item.year || groups.length === 0) groups.push({ year: item.year, items: [item] })
  else groups[groups.length - 1].items.push(item)
  return groups
}, [])

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container-page">
        <SectionHeading
          id="experience-title"
          size="xl"
          title={SECTION_COPY.experience.title}
          intro={SECTION_COPY.experience.intro}
        />

        <ol className="grid border-y border-line-strong sm:grid-cols-3" aria-label="Role progression">
          {CAREER_LADDER.map((step, i) => (
            <li
              key={step.role}
              className="border-line py-6 max-sm:[&+li]:border-t sm:py-8 sm:[&+li]:border-l sm:[&+li]:pl-8"
            >
              <p className="text-small text-ink-muted">
                {step.year}
                {i === CAREER_LADDER.length - 1 ? ' to today' : ''}
              </p>
              <p className="mt-2 text-xl font-medium tracking-tight">{step.role}</p>
              <p className="mt-1 text-body text-ink-muted">{step.note}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-x-14 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xl font-medium tracking-tight">{PROFILE.company}</p>
            <p className="mt-1.5 text-body text-ink-muted">
              {PROFILE.location}, since {PROFILE.since}
            </p>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group link-underline mt-4 inline-flex min-h-8 items-center gap-1.5 text-body font-medium"
            >
              LinkedIn profile
              <Icon name="out" />
            </a>
          </div>

          <ul className="space-y-6 lg:col-span-8">
            {EXPERIENCE_POINTS.map((point) => (
              <li key={point} className="max-w-[68ch] text-base leading-relaxed text-ink-muted sm:text-lead">
                {point}
              </li>
            ))}
          </ul>
        </div>

        <details className="group/timeline mt-16 border-y border-line">
          <summary className="group flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lead font-medium [&::-webkit-details-marker]:hidden">
            Career timeline: {JOURNEY.length} milestones, {JOURNEY[0].year} to today
            <Icon name="plus" className="text-xl group-open/timeline:rotate-45" />
          </summary>
          <ol className="pb-6">
            {TIMELINE.map((group) => (
              <li
                key={group.year + group.items[0].title}
                className="grid gap-x-14 gap-y-4 border-t border-line py-6 lg:grid-cols-12"
              >
                <p className="text-xl font-medium tracking-tight lg:col-span-4">{group.year}</p>
                <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:col-span-8">
                  {group.items.map((item) => (
                    <li key={item.title}>
                      <h3 className="text-body">{item.title}</h3>
                      <p className="mt-1 text-small leading-relaxed text-ink-muted">{item.note}</p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </details>
      </div>
    </section>
  )
}
