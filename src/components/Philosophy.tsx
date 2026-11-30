import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { ABOUT, PROFILE, SECTION_COPY, SECTION_NUMBERS } from '../data/content'

export default function Philosophy() {
  return (
    <section id="about" className="section-compact border-t border-line" aria-labelledby="about-title">
      <div className="container-page">
        <SectionHeading
          index={SECTION_NUMBERS.about}
          label={SECTION_COPY.about.label}
          title={
            <span id="about-title">
              {SECTION_COPY.about.title}{' '}
              <em className="font-serif italic text-accent">{SECTION_COPY.about.emphasis}</em>.
            </span>
          }
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="body-lg text-ink">
                I’m a frontend engineer based in {PROFILE.location}, with {PROFILE.experience}.
              </p>
              {ABOUT.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="body-lg mt-5">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={100}>
              <figure className="mt-8 rounded-xl border border-line bg-paper-raised p-6">
                <blockquote className="font-serif text-[22px] leading-snug text-ink sm:text-[26px]">
                  {ABOUT.quote}
                </blockquote>
                <figcaption className="label mt-4">Working principle</figcaption>
              </figure>
            </Reveal>

            <Reveal delay={160}>
              <dl className="mt-8 grid grid-cols-2 gap-y-5 border-t border-line pt-6">
                {[
                  ['Based in', PROFILE.location],
                  ['Experience', PROFILE.experience],
                  ...ABOUT.facts,
                ].map(([term, detail]) => (
                  <div key={term}>
                    <dt className="label">{term}</dt>
                    <dd className="mt-1.5 text-body text-ink">{detail}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ul className="border-t border-line">
              {ABOUT.principles.map((principle, i) => (
                <Reveal as="li" key={principle.title} delay={i * 60} className="group">
                  <div className="grid grid-cols-[auto_1fr] gap-4 border-b border-line py-5 transition-colors duration-300 hover:bg-paper-raised sm:gap-6 sm:py-6">
                    <span className="label tabular pt-1 text-ink-faint transition-colors group-hover:text-accent-deep">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="text-lead font-medium tracking-tight sm:text-lg">
                        {principle.title}
                      </h3>
                      <p className="measure mt-2 text-body leading-relaxed text-ink-muted">
                        {principle.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
