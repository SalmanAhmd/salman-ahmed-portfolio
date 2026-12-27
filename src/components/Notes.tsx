import { Link } from 'react-router-dom'
import Icon from './Icon'
import PostList from './PostList'
import SectionHeading from './SectionHeading'
import { POSTS, SECTION_COPY } from '../data/content'

const LATEST = 3

export default function Notes() {
  return (
    <section id="notes" className="section border-t border-line" aria-labelledby="notes-title">
      <div className="container-page">
        <SectionHeading id="notes-title" title={SECTION_COPY.notes.title} intro={SECTION_COPY.notes.intro} />
        <PostList posts={POSTS.slice(0, LATEST)} as="h3" />
        {POSTS.length > LATEST ? (
          <Link to="/blog" className="btn-ghost group mt-8">
            All {POSTS.length} notes
            <Icon name="right" />
          </Link>
        ) : null}
      </div>
    </section>
  )
}
