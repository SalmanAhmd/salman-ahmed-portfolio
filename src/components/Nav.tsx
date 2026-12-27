import Icon from './Icon'
import ThemeToggle from './ThemeToggle'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_LINKS, PROFILE } from '../data/content'
import { useActiveSection } from '../hooks'

/** Matches Tailwind's lg breakpoint, where the inline nav replaces the menu. */
const DESKTOP_MIN = 1024
/** Matches --nav-h in index.css. */
const NAV_HEIGHT = 68

const NAV_IDS: string[] = [...NAV_LINKS.map((link) => link.id), 'github', 'contact']

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [overDark, setOverDark] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)
  const progressRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const active = useActiveSection(NAV_IDS, location.pathname)

  // One scroll pass for everything the bar shows: progress is written straight to
  // the DOM, and the two flags only re-render when they flip.
  useEffect(() => {
    let frame = 0
    const update = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      progressRef.current?.style.setProperty('transform', `scaleX(${max > 0 ? doc.scrollTop / max : 0})`)
      setScrolled(window.scrollY > 12)
      const middle = NAV_HEIGHT / 2
      setOverDark(
        [...document.querySelectorAll('[data-dark]')].some((section) => {
          const { top, bottom } = section.getBoundingClientRect()
          return top <= middle && bottom > middle
        }),
      )
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
    // A new route has different sections under the bar.
    // oxlint-disable-next-line react/exhaustive-effect-dependencies
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // The menu only exists below lg; close it if the viewport grows past that so
  // the body scroll lock doesn't outlive a hidden dialog.
  useEffect(() => {
    const desktop = window.matchMedia(`(min-width: ${DESKTOP_MIN}px)`)
    const onChange = () => desktop.matches && setOpen(false)
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (open) {
      menuRef.current?.querySelector('a')?.focus()
    } else if (wasOpen.current && window.innerWidth < DESKTOP_MIN) {
      toggleRef.current?.focus()
    }
    wasOpen.current = open
  }, [open])

  return (
    <>
      <a
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled ? 'border-b border-line bg-paper/90 backdrop-blur-md' : 'border-b border-transparent'
        } ${overDark && !open ? 'on-dark' : ''}`}
        style={{ height: 'var(--nav-h)' }}
      >
        <nav
          className="container-page flex h-full items-center justify-between gap-6"
          aria-label="Primary"
        >
          <Link
            to="/#top"
            className="group flex min-h-10 items-center gap-2.5 whitespace-nowrap py-2 text-body font-medium tracking-tight"
          >
            <svg
              aria-hidden
              viewBox="0 0 32 32"
              className="h-6 w-6 transition-transform duration-500 ease-out-expo group-hover:rotate-90"
            >
              <rect width="32" height="32" rx="6" className={overDark && !open ? 'fill-paper-raised' : 'fill-panel'} />
              <path
                d="M19.2 10.2c-1-.9-2.3-1.4-3.9-1.4-3 0-4.9 1.6-4.9 3.9 0 2 1.3 3.1 4.1 3.8l1.4.4c1.5.4 2.1.9 2.1 1.8 0 1.1-1 1.8-2.6 1.8-1.5 0-2.7-.5-3.6-1.5"
                fill="none"
                strokeWidth="2.3"
                strokeLinecap="round"
                className="stroke-accent"
              />
              <rect x="21.4" y="19.6" width="3.4" height="3.4" className="fill-accent" />
            </svg>
            {PROFILE.name}
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id
              return (
                <li key={link.id}>
                  <Link
                    to={`/#${link.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative block px-3.5 py-2 text-ui transition-colors duration-200 ${
                      isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left bg-accent transition-transform duration-300 ease-out-expo ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="btn-ghost group hidden h-9 px-3 text-ui min-[440px]:inline-flex sm:px-4">
              Resume
              <Icon name="out" />
            </a>
            <Link
              to="/#contact"
              aria-current={active === 'contact' ? 'true' : undefined}
              className={`btn-ghost group hidden h-9 px-4 text-ui sm:inline-flex ${
                active === 'contact' ? 'border-ink' : ''
              }`}
            >
              Let’s talk
              <Icon name="right" />
            </Link>
            <button
              type="button"
              ref={toggleRef}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-line lg:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 block h-px w-full bg-ink transition-all duration-300 ease-out-expo ${
                    open ? 'top-1.5 rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute left-0 block h-px w-full bg-ink transition-all duration-300 ease-out-expo ${
                    open ? 'top-1.5 -rotate-45' : 'top-3'
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>

        <div
          ref={progressRef}
          aria-hidden
          className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent"
          style={{ transform: 'scaleX(0)' }}
        />
      </header>

      {open ? (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-paper pt-[var(--nav-h)] lg:hidden"
        >
        <div className="container-page flex flex-1 flex-col justify-between pb-10 pt-8">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link, i) => (
              <li
                key={link.id}
                className={open ? 'animate-menu-in' : ''}
                style={{ animationDelay: `${60 + i * 45}ms` }}
              >
                <Link
                  to={`/#${link.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between border-b border-line py-5 text-3xl font-medium tracking-tightest"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li
              className={open ? 'animate-menu-in' : ''}
              style={{ animationDelay: `${60 + NAV_LINKS.length * 45}ms` }}
            >
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-line py-5 text-3xl font-medium tracking-tightest"
              >
                Resume
                <Icon name="out" className="self-center" />
              </a>
            </li>
            <li
              className={open ? 'animate-menu-in' : ''}
              style={{ animationDelay: `${60 + (NAV_LINKS.length + 1) * 45}ms` }}
            >
              <Link
                to="/#contact"
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-line py-5 text-3xl font-medium tracking-tightest text-accent-deep"
              >
                Let’s talk
                <Icon name="right" className="self-center" />
              </Link>
            </li>
          </ul>

          <div className="flex flex-wrap gap-3">
            <a href={PROFILE.github} className="btn-ghost" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              className="btn-ghost"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`} className="btn-ghost">
              Email
            </a>
          </div>
        </div>
      </div>
      ) : null}
    </>
  )
}
