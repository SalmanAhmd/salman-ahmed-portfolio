import { Link } from 'react-router-dom'
import { formatPostDate, type BlogPost } from '../data/content'

/** Post index, shared by the home page and /blog so both read the same way. */
export default function PostList({ posts, as: Title = 'h2' }: { posts: BlogPost[]; as?: 'h2' | 'h3' }) {
  return (
    <ul className="border-b border-line">
      {posts.map((post) => (
        <li key={post.slug} className="border-t border-line">
          <Link
            to={`/blog/${post.slug}`}
            className="group grid gap-x-14 gap-y-2 py-7 lg:grid-cols-12 lg:items-baseline"
          >
            <p className="text-small text-ink-muted max-lg:order-last lg:col-span-3">
              {formatPostDate(post.date)}, {post.readingTime}
            </p>
            <div className="lg:col-span-9">
              <Title className="text-xl decoration-accent decoration-2 underline-offset-[6px] group-hover:underline sm:text-2xl">
                {post.title}
              </Title>
              <p className="mt-2 max-w-[65ch] text-body leading-relaxed text-ink-muted">{post.summary}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
