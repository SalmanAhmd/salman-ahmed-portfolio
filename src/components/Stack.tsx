import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { SECTION_COPY, SECTION_NUMBERS, STACK, type StackItem } from '../data/content'

export default function Stack() {
  return (
    <section id="engineering" className="section-compact border-t border-line" aria-labelledby="stack-title">
      <div className="container-page">
        <SectionHeading
          index={SECTION_NUMBERS.engineering}
          label={SECTION_COPY.engineering.label}
          title={<span id="stack-title">{SECTION_COPY.engineering.title}</span>}
          intro={SECTION_COPY.engineering.intro}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {STACK.map((group, gi) => {
            const span =
              group.group === 'Core' || group.group === 'Architecture'
                ? 'lg:col-span-3'
                : 'lg:col-span-2'
            return (
              <Reveal
                key={group.group}
                delay={gi * 70}
                className={`${span} rounded-lg border border-line bg-paper-raised p-5 sm:p-6`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-body font-medium tracking-tight">{group.group}</h3>
                  <span className="label tabular">{String(gi + 1).padStart(2, '0')}</span>
                </div>
                <p className="label mt-1.5 normal-case tracking-normal text-ink-faint">
                  {group.caption}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item: StackItem) => (
                    <li
                      key={item.name}
                      className="rounded-md border border-line bg-paper-sunk px-2.5 py-1.5 font-mono text-xs text-ink-muted"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>

                {group.items.some((item) => item.note) ? (
                  <dl className="mt-5 space-y-2 border-t border-line pt-4">
                    {group.items
                      .filter((item) => item.note)
                      .map((item) => (
                        <div key={item.name} className="flex flex-wrap gap-x-2 text-small">
                          <dt className="font-medium text-ink">{item.name}</dt>
                          <dd className="text-ink-muted">{item.note}</dd>
                        </div>
                      ))}
                  </dl>
                ) : null}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
