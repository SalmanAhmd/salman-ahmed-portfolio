import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { CAREER_LADDER, EXPERIENCE_POINTS, JOURNEY, PROFILE, SECTION_COPY, SECTION_NUMBERS } from '../data/content'

/** Group milestones under the last stated year, so undated rows sit with their period instead of showing a blank year. */
const TIMELINE = JOURNEY.reduce<{ year: string; items: (typeof JOURNEY)[number][] }[]>((groups, item) => {
  if (item.year || groups.length === 0) groups.push({ year: item.year, items: [item] })
  else groups[groups.length - 1].items.push(item)
  return groups
}, [])

export default function Experience() {
  return (
    <section id="experience" className="section border-t border-line" aria-labelledby="experience-title">
      <div className="container-page">
        <SectionHeading
          index={SECTION_NUMBERS.experience}
          label={SECTION_COPY.experience.label}
          size="xl"
          title={<span id="experience-title">{SECTION_COPY.experience.title}</span>}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+40px)]">
              <Reveal>
                <div className="rounded-lg border border-line bg-paper-raised p-6 sm:p-7">
                  <p className="label">Current</p>
                  <p className="mt-3 text-xl font-medium tracking-tight">{PROFILE.company}</p>
                  <p className="mt-1 text-body text-ink-muted">{PROFILE.role}</p>

                  <ol className="mt-6 border-t border-line pt-5" aria-label="Role progression">
                    {CAREER_LADDER.map((step, i) => (
                      <li key={step.role} className="relative grid grid-cols-[3rem_1fr] gap-3 pb-5 last:pb-0">
                        {i < CAREER_LADDER.length - 1 ? (
                          <span aria-hidden className="absolute bottom-0 left-[1.1rem] top-6 w-px bg-line" />
                        ) : null}
                        <span className="label tabular pt-0.5 text-accent-deep">{step.year}</span>
                        <span>
                          <span
                            className={`block text-ui font-medium ${
                              i === CAREER_LADDER.length - 1 ? 'text-ink' : 'text-ink-muted'
                            }`}
                          >
                            {step.role}
                          </span>
                          <span className="mt-0.5 block text-small text-ink-faint">{step.note}</span>
                        </span>
                      </li>
                    ))}
                  </ol>

                  <p className="mt-5 border-t border-line pt-5 text-sm text-ink-muted">{PROFILE.location}</p>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-6 inline-flex min-h-10 items-center gap-1.5 border-t border-line pt-5 text-sm font-medium text-ink"
                  >
                    LinkedIn profile
                    <span aria-hidden className="text-ink-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-deep">
                      ↗
                    </span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <p className="body-lg max-w-2xl">
                {SECTION_COPY.experience.intro}
              </p>
            </Reveal>

            <ul className="mt-9 border-t border-line">
              {EXPERIENCE_POINTS.map((point, i) => (
                <Reveal as="li" key={point} delay={i * 40} className="group">
                  <div className="grid grid-cols-[auto_1fr] gap-4 border-b border-line py-4 transition-all duration-300 sm:gap-6 sm:py-[18px]">
                    <span
                      aria-hidden
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-line-strong transition-colors duration-300 group-hover:bg-accent"
                    />
                    <p className="measure text-body leading-relaxed text-ink-muted transition-colors duration-300 group-hover:text-ink">
                      {point}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={120}>
              <details className="group/timeline mt-10 rounded-lg border border-line bg-paper-raised">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 sm:px-7 [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="label block">Career timeline</span>
                    <span className="mt-1 block text-body text-ink">
                      {JOURNEY.length} milestones, {JOURNEY[0].year} to today
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-ink-muted transition-transform duration-300 ease-out-expo group-open/timeline:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <ol className="border-t border-line px-6 pb-2 sm:px-7">
                  {TIMELINE.map((group) => (
                    <li
                      key={group.year + group.items[0].title}
                      className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-line py-4 last:border-b-0"
                    >
                      <span className="label tabular pt-1 text-accent-deep">{group.year}</span>
                      <ul className="space-y-3">
                        {group.items.map((item) => (
                          <li key={item.title}>
                            <h3 className="text-body font-medium text-ink">{item.title}</h3>
                            <p className="mt-1 text-small text-ink-muted">{item.note}</p>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </details>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
