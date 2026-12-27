import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { PROFILE } from '../data/content'
import { useDocumentTitle } from '../hooks'

export default function NotFound() {
  useDocumentTitle(`Page not found — ${PROFILE.name}`)

  return (
    <div className="page">
      <div className="container-page">
        <PageHeader title="This page doesn’t exist." intro="The link may be broken or the page may have moved.">
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/" className="btn-solid">
              Go to the home page
            </Link>
            <Link to="/blog" className="btn-ghost">
              Read the notes
            </Link>
          </div>
        </PageHeader>
      </div>
    </div>
  )
}
