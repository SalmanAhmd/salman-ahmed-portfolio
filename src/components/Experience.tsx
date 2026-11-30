import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { EXPERIENCE_POINTS, JOURNEY, PROFILE, SECTION_NUMBERS } from '../data/content'

export default function Experience() {
  return (
    <section id="experience" className="section border-t border-line" aria-labelledby="experience-title">
      <div className="container-page">
        <SectionHeading
          index={SECTION_NUMBERS.experience}
          label="Experience"
          size="xl"
          title={<span id="experience-title">Where the depth was built.</span>}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+40px)]">
              <Reveal>
                <div className="rounded-xl border border-line bg-paper-raised p-6 sm:p-7">
                  <p className="label">Current</p>
                  <p className="mt-3 text-xl font-medium tracking-tight">{PROFILE.company}</p>
                  <p className="mt-1 text-body text-ink-muted">{PROFILE.role}</p>

                  <dl className="mt-6 space-y-4 border-t border-line pt-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="label">Location</dt>
                      <dd className="text-sm">{PROFILE.location}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="label">Started</dt>
                      <dd className="text-sm">{PROFILE.since}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="label">Focus</dt>
                      <dd className="text-right text-sm">React · React Native</dd>
                    </div>
                  </dl>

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
                At FynTune I’ve worked on the same hard problem for years, a benefits platform that
                keeps growing in tenants, rules and surface area, which means the work naturally
                moved from writing features to deciding how features get written.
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
              <details className="group/timeline mt-10 rounded-xl border border-line bg-paper-raised">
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
                  {JOURNEY.map((item) => (
                    <li
                      key={item.title}
                      className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-line py-4 last:border-b-0"
                    >
                      <span className="label tabular pt-1 text-accent-deep">{item.year ?? ''}</span>
                      <div>
                        <h3 className="text-body font-medium text-ink">{item.title}</h3>
                        <p className="mt-1 text-small text-ink-muted">{item.note}</p>
                      </div>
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
