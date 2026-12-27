import { Link } from 'react-router-dom'
import Icon from './Icon'
import { BUILD_DATE, PROFILE } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper py-10">
      <div className="container-page flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-body font-medium tracking-tight">{PROFILE.name}</p>
          <p className="label mt-1.5">
            {PROFILE.role}, {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="link-underline link-quiet"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="link-underline link-quiet"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="link-underline link-quiet"
          >
            Email
          </a>
          <Link to="/play" className="link-underline link-quiet">
            Play Snake
          </Link>
          <Link
            to="/#top"
            className="link-underline link-quiet"
          >
            Back to top
            <Icon name="up" />
          </Link>
        </div>

        <p className="label">
          © {BUILD_DATE.getFullYear()} · Built with React &amp; Vite
        </p>
      </div>
    </footer>
  )
}
