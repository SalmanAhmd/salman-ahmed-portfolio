import { useEffect, useState } from 'react'
import Magnetic from './Magnetic'
import Reveal from './Reveal'
import { CONTACT, PROFILE, SECTION_NUMBERS } from '../data/content'

const solid =
  'group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-medium text-panel transition-colors duration-300 hover:bg-accent-deep hover:text-white'
const ghost =
  'group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-7 text-sm font-medium text-white transition-all duration-300 ease-out-expo hover:border-white/70 hover:bg-white/5'

function CopyEmail() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(PROFILE.email).then(
          () => setCopied(true),
          () => undefined,
        )
      }}
      className="inline-flex min-h-8 items-center rounded-md border border-white/15 px-2.5 text-white/70 transition-colors hover:border-white/40 hover:text-white"
    >
      <span aria-live="polite">{copied ? CONTACT.copiedEmail : CONTACT.copyEmail}</span>
    </button>
  )
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="section relative overflow-hidden bg-panel text-white"
      aria-labelledby="contact-title"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-1/2 h-[380px] w-[560px] -translate-x-1/2 rounded-full opacity-[0.12] blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)' }}
      />

      <div className="container-page relative">
        <Reveal className="section-index">
          <span className="tabular text-accent-soft">{SECTION_NUMBERS.contact}</span>
          <span className="text-white/55">{CONTACT.label}</span>
        </Reveal>

        <Reveal delay={80}>
          <h2 id="contact-title" className="headline-lg mt-6 max-w-[18ch]">
            {CONTACT.title}
          </h2>
        </Reveal>

        <Reveal delay={150}>
          <p className="measure mt-6 text-lead leading-relaxed text-white/60 sm:text-lg">
            {CONTACT.intro}
          </p>
        </Reveal>

        <Reveal delay={220}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic href={`mailto:${PROFILE.email}`} strength={0.14} className={solid}>
              {CONTACT.emailCta}
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </Magnetic>
            <a href={PROFILE.resume} target="_blank" rel="noreferrer" className={ghost}>
              {CONTACT.resumeCta}
              <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
            </a>
            <Magnetic href={PROFILE.linkedin} external strength={0.1} className={ghost}>
              LinkedIn
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                ↗
              </span>
            </Magnetic>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs tracking-wide text-white/55">
            <a
              href={`mailto:${PROFILE.email}`}
              className="link-underline inline-flex min-h-8 items-center text-white/80 hover:text-white"
            >
              {PROFILE.email}
            </a>
            <CopyEmail />
            <span aria-hidden className="text-white/45">·</span>
            {PROFILE.location}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
