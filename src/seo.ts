import { CASE_PAGES, NOTES_PAGE, POSTS, PROFILE } from './data/content'

export const SITE_URL = 'https://salman-ahmed.site'

export type PageMeta = {
  /** Route path as the router sees it, e.g. `/blog/my-post`. */
  path: string
  title: string
  description: string
  type: 'profile' | 'website' | 'article'
  publishedTime?: string
  tags?: string[]
  /** Sitemap priority; omit to leave the page out of the sitemap. */
  priority?: number
}

const DEFAULT_DESCRIPTION = `Portfolio of ${PROFILE.name}, an experienced frontend engineer specializing in React, TypeScript, React Native, and scalable frontend architecture.`

/** Every route that gets its own prerendered HTML file. */
export function getPages(): PageMeta[] {
  return [
    {
      path: '/',
      title: `${PROFILE.name} — ${PROFILE.role}`,
      description: DEFAULT_DESCRIPTION,
      type: 'profile',
      priority: 1,
    },
    ...CASE_PAGES.map(
      (page): PageMeta => ({
        path: `/work/${page.slug}`,
        title: `${page.title} — ${PROFILE.name}`,
        description: page.summary,
        type: 'article',
        priority: 0.9,
      }),
    ),
    {
      path: '/blog',
      title: `Notes — ${PROFILE.name}`,
      description: `Writing by ${PROFILE.name} on frontend architecture, performance trade-offs and lessons from large React codebases.`,
      type: 'website',
      priority: 0.8,
    },
    ...POSTS.map(
      (post): PageMeta => ({
        path: `/blog/${post.slug}`,
        title: `${post.title} — ${PROFILE.name}`,
        description: post.summary,
        type: 'article',
        publishedTime: post.date,
        tags: post.tags,
        priority: 0.7,
      }),
    ),
    {
      path: '/play',
      title: `Snake — ${PROFILE.name}`,
      description: 'A tiny terminal-style Snake game. A quick break, then back to building.',
      type: 'website',
      priority: 0.3,
    },
  ]
}

export const NOT_FOUND_META: PageMeta = {
  path: '/404',
  title: `Page not found — ${PROFILE.name}`,
  description: DEFAULT_DESCRIPTION,
  type: 'website',
}

/** Public URL for a route. Nested routes get a trailing slash, matching how GitHub Pages serves `dir/index.html`. */
export function canonicalUrl(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}/`
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

/** The per-page `<head>` tags. Site-wide tags (image, fonts, JSON-LD) stay in index.html. */
export function renderHead(page: PageMeta, { indexable = true } = {}): string {
  const url = canonicalUrl(page.path)
  const title = escapeAttr(page.title)
  const description = escapeAttr(page.description)
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${indexable ? 'index, follow' : 'noindex'}" />`,
    indexable ? `<link rel="canonical" href="${url}" />` : '',
    `<meta property="og:type" content="${page.type}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    indexable ? `<meta property="og:url" content="${url}" />` : '',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
  ]
  if (page.type === 'profile') {
    tags.push('<meta property="profile:first_name" content="Salman" />')
    tags.push('<meta property="profile:last_name" content="Ahmed Ansari" />')
  }
  if (page.type === 'article') {
    if (page.publishedTime) {
      tags.push(`<meta property="article:published_time" content="${page.publishedTime}" />`)
    }
    tags.push(`<meta property="article:author" content="${escapeAttr(PROFILE.name)}" />`)
    for (const tag of page.tags ?? []) {
      tags.push(`<meta property="article:tag" content="${escapeAttr(tag)}" />`)
    }
  }
  if (page.publishedTime) {
    const article = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: page.title.replace(` — ${PROFILE.name}`, ''),
      description: page.description,
      datePublished: page.publishedTime,
      keywords: page.tags,
      url,
      author: { '@type': 'Person', name: PROFILE.name, url: `${SITE_URL}/` },
    }
    // `<` is escaped so no text can close the script element.
    tags.push(`<script type="application/ld+json">${JSON.stringify(article).replace(/</g, '\\u003c')}</script>`)
  }
  return tags.filter(Boolean).join('\n    ')
}

/** RSS 2.0 feed of published notes, written to /feed.xml. */
export function renderFeed(): string {
  const items = POSTS.map((post) => {
    const url = canonicalUrl(`/blog/${post.slug}`)
    return `    <item>
      <title>${escapeAttr(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeAttr(post.summary)}</description>
    </item>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Notes by ${escapeAttr(PROFILE.name)}</title>
    <link>${canonicalUrl('/blog')}</link>
    <description>${escapeAttr(NOTES_PAGE.intro)}</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`
}
