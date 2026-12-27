import SectionHeading from './SectionHeading'
import { ABOUT, SECTION_COPY } from '../data/content'

export default function About() {
  return (
    <section id="about" className="section border-t border-line" aria-labelledby="about-title">
      <div className="container-page">
        <SectionHeading
          id="about-title"
          title={
            <>
              {SECTION_COPY.about.title} <em className="mark">{SECTION_COPY.about.emphasis}</em>.
            </>
          }
        />

        <div className="grid gap-x-14 gap-y-6 lg:grid-cols-2">
          {ABOUT.bio.map((paragraph) => (
            <p key={paragraph} className="body-lg max-w-[60ch]">
              {paragraph}
            </p>
          ))}
        </div>

        <ul className="mt-16 grid gap-x-14 border-t border-line pt-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {ABOUT.principles.map((principle) => (
            <li key={principle.title} className="pb-10">
              <h3 className="text-xl">{principle.title}</h3>
              <p className="mt-2.5 text-body leading-relaxed text-ink-muted">{principle.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
