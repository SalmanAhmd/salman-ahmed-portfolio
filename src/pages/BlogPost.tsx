import { Link, useParams } from 'react-router-dom'
import { POST_BODIES } from 'virtual:post-bodies'
import NotFound from './NotFound'
import PageHeader from '../components/PageHeader'
import { formatPostDate, POSTS, PROFILE, type BlogPost as Post } from '../data/content'
import { useDocumentTitle } from '../hooks'

function Neighbor({ post, label, end = false }: { post?: Post; label: string; end?: boolean }) {
  if (!post) return <span className="max-sm:hidden" />
  return (
    <Link to={`/blog/${post.slug}`} className={`group block ${end ? 'sm:text-right' : ''}`}>
      <span className="text-small text-ink-muted">{label}</span>
      <span className="mt-1.5 block text-xl font-medium tracking-tightest decoration-accent decoration-2 underline-offset-[6px] text-balance group-hover:underline">
        {post.title}
      </span>
    </Link>
  )
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const index = POSTS.findIndex((item) => item.slug === slug)
  const post = POSTS[index]

  useDocumentTitle(`${post ? post.title : 'Note not found'} — ${PROFILE.name}`)

  if (!post) return <NotFound />

  return (
    <article className="page">
      <div className="container-page">
        <PageHeader
          back={{ to: '/blog', label: 'All notes' }}
          title={post.title}
          meta={`${formatPostDate(post.date)}, ${post.readingTime}. ${post.tags.join(', ')}.`}
        />

        <div className="mt-12 grid gap-x-14 border-t border-line pt-10 lg:grid-cols-12 lg:pt-14">
          <div className="lg:col-span-8 lg:col-start-3">
            <p className="max-w-[62ch] text-xl leading-relaxed text-ink sm:text-2xl sm:leading-normal">{post.summary}</p>
            <div className="mt-9 max-w-[66ch] space-y-6">
              {POST_BODIES[post.slug].map((paragraph) => (
                <p key={paragraph} className="text-lead leading-[1.7] text-ink-muted sm:text-lg sm:leading-[1.7]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        <nav aria-label="More notes" className="mt-16 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
          <Neighbor post={POSTS[index + 1]} label="Previous note" />
          <Neighbor post={POSTS[index - 1]} label="Next note" end />
        </nav>
      </div>
    </article>
  )
}
