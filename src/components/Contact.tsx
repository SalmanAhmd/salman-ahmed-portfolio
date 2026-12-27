import { useEffect, useState } from 'react'
import Magnetic from './Magnetic'
import Icon from './Icon'
import { CONTACT, PROFILE } from '../data/content'

function CopyEmail() {
  const [result, setResult] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (result === 'idle') return
    const timer = window.setTimeout(() => setResult('idle'), 2500)
    return () => window.clearTimeout(timer)
  }, [result])

  return (
    <button
      type="button"
      onClick={() => {
        if (!navigator.clipboard) {
          setResult('failed')
          return
        }
        navigator.clipboard.writeText(PROFILE.email).then(
          () => setResult('copied'),
          () => setResult('failed'),
        )
      }}
      className="btn-ghost"
    >
      <span aria-live="polite">
        {result === 'copied' ? CONTACT.copiedEmail : result === 'failed' ? CONTACT.copyFailed : CONTACT.copyEmail}
      </span>
    </button>
  )
}

export default function Contact() {
  return (
    <section id="contact" data-dark className="section on-dark bg-panel" aria-labelledby="contact-title">
      <div className="container-page">
        <div className="grid items-end gap-x-14 gap-y-6 lg:grid-cols-12">
          <h2 id="contact-title" className="headline-section lg:col-span-7">
            {CONTACT.title}
          </h2>
          <p className="body-lg max-w-xl lg:col-span-5 lg:pb-2">{CONTACT.intro}</p>
        </div>

        <div className="mt-14 border-t border-line pt-8 lg:mt-20">
          <a
            href={`mailto:${PROFILE.email}`}
            className="break-words text-[clamp(1.25rem,5.2vw,3.25rem)] font-medium leading-tight tracking-tightest underline decoration-line-strong decoration-2 underline-offset-[0.2em] transition-colors duration-300 hover:decoration-accent"
          >
            {PROFILE.email}
          </a>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic href={`mailto:${PROFILE.email}`} strength={0.14} className="btn-solid group">
              {CONTACT.emailCta}
              <Icon name="right" />
            </Magnetic>
            <CopyEmail />
            <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="btn-ghost group">
              {CONTACT.resumeCta}
              <Icon name="out" />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn-ghost group">
              LinkedIn
              <Icon name="out" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
