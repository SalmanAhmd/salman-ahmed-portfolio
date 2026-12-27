import PageHeader from '../components/PageHeader'
import PostList from '../components/PostList'
import { NOTES_PAGE, POSTS, PROFILE } from '../data/content'
import { useDocumentTitle } from '../hooks'

export default function Blog() {
  useDocumentTitle(`Notes — ${PROFILE.name}`)

  return (
    <div className="page">
      <div className="container-page">
        <PageHeader title={NOTES_PAGE.title} intro={NOTES_PAGE.intro} />
        <div className="mt-14">
          {POSTS.length > 0 ? (
            <PostList posts={POSTS} />
          ) : (
            <p className="body-lg border-t border-line pt-8">No published notes yet. The first ones will appear here.</p>
          )}
        </div>
        <p className="mt-8 text-body text-ink-muted">
          <a href="/feed.xml" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-accent-deep">
            Follow by RSS
          </a>
        </p>
      </div>
    </div>
  )
}
