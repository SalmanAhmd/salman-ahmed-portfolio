import SectionHeading from './SectionHeading'
import { SECTION_COPY, STACK } from '../data/content'

export default function Stack() {
  return (
    <section id="engineering" className="section" aria-labelledby="stack-title">
      <div className="container-page">
        <SectionHeading id="stack-title" title={SECTION_COPY.engineering.title} intro={SECTION_COPY.engineering.intro} />

        <div className="border-b border-line">
          {STACK.map((group) => {
            const noted = group.items.filter((item) => item.note)
            const plain = group.items.filter((item) => !item.note)
            return (
              <div key={group.group} className="grid gap-x-14 gap-y-4 border-t border-line py-7 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h3 className="text-xl">{group.group}</h3>
                  <p className="mt-1 text-body text-ink-muted">{group.caption}</p>
                </div>
                <div className="lg:col-span-8">
                  {plain.length ? (
                    <p className="text-lead leading-relaxed">{plain.map((item) => item.name).join(', ')}</p>
                  ) : null}
                  {noted.length ? (
                    <dl className={`grid gap-x-10 gap-y-3 sm:grid-cols-2 ${plain.length ? 'mt-5' : ''}`}>
                      {noted.map((item) => (
                        <div key={item.name}>
                          <dt className="text-lead">{item.name}</dt>
                          <dd className="text-small text-ink-muted">{item.note}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
