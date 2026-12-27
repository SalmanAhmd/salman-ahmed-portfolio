import Icon from './Icon'
import Magnetic from './Magnetic'
import Reveal from './Reveal'
import TenantDemo from './TenantDemo'
import { HERO, PROFILE } from '../data/content'

export default function Hero() {
  return (
    <section id="top" className="relative pb-20 pt-[calc(var(--nav-h)+40px)] sm:pb-28 lg:pt-[calc(var(--nav-h)+64px)]">
      <div aria-hidden className="grid-bg mask-fade-b pointer-events-none absolute inset-0 opacity-70" />

      <div className="container-page relative">
        <div className="grid items-end gap-x-14 gap-y-8 lg:grid-cols-12">
          <h1 className="headline-xl lg:col-span-8">
            {HERO.headlineLines.map((line, i) => (
              <span key={line} className="block">
                {line}
                {i === HERO.headlineLines.length - 1 ? (
                  <>
                    {' '}
                    <em className="mark">{HERO.emphasis}</em>.
                  </>
                ) : null}
              </span>
            ))}
          </h1>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="text-lead leading-relaxed text-ink-muted">
              I’m <span className="font-medium text-ink">{PROFILE.name}</span>: {HERO.intro}
            </p>
            <p className="mt-3 text-body leading-relaxed text-ink-muted">{HERO.roleLine}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Magnetic to="/#case-study" className="btn-solid group">
                {HERO.primaryCta}
                <Icon name="down" />
              </Magnetic>
              <Magnetic to="/#contact" className="btn-ghost group" strength={0.1}>
                {HERO.contactCta}
              </Magnetic>
            </div>
          </div>
        </div>

        <Reveal immediate delay={80} className="mt-12 sm:mt-16">
          <TenantDemo />
        </Reveal>
      </div>
    </section>
  )
}
