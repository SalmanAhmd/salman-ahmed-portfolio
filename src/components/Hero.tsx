import HeroVisual from './HeroVisual'
import Magnetic from './Magnetic'
import Reveal from './Reveal'
import { HERO, PROFILE } from '../data/content'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[calc(var(--nav-h)+56px)] pb-16 sm:pb-24 lg:pt-[calc(var(--nav-h)+96px)]">
      <div aria-hidden className="grid-bg mask-fade-b pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full opacity-[0.07] blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)' }}
      />

      <div className="container-page relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal immediate>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-paper-raised px-3.5 py-1.5">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span className="label text-ink-muted">
                  {PROFILE.experience}
                </span>
              </p>
            </Reveal>

            <Reveal immediate delay={90}>
              <h1 className="headline-xl mt-7">
                {HERO.headlineLines.map((line, i) =>
                  i < HERO.headlineLines.length - 1 ? (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ) : (
                    <span key={line} className="block">
                      {line} <em className="font-serif italic text-accent">{HERO.emphasis}</em>.
                    </span>
                  ),
                )}
              </h1>
            </Reveal>

            <Reveal immediate delay={170}>
              <p className="body-lg mt-7 max-w-xl">
                I’m <span className="text-ink">{PROFILE.name}</span>: {HERO.intro}
              </p>
            </Reveal>

            <Reveal immediate delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Magnetic to="/#case-study" className="btn-solid group">
                  {HERO.primaryCta}
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5">
                    ↓
                  </span>
                </Magnetic>
                <Magnetic to="/#contact" className="btn-ghost group" strength={0.1}>
                  {HERO.contactCta}
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                    →
                  </span>
                </Magnetic>
              </div>
            </Reveal>

          </div>

          <div className="lg:col-span-5">
            <Reveal immediate delay={200}>
              <HeroVisual />
            </Reveal>
          </div>
        </div>

        <Reveal immediate delay={400}>
          <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 sm:mt-20">
            <span className="label">{PROFILE.location}</span>
            <span aria-hidden className="hidden h-3 w-px bg-line-strong sm:block" />
            <span className="label">{PROFILE.role}</span>
            <span aria-hidden className="hidden h-3 w-px bg-line-strong sm:block" />
            <span className="label">{HERO.focusLine}</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
