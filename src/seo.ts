import { CASE_PAGES, POSTS, PROFILE } from './data/content'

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

const DEFAULT_DESCRIPTION = `Portfolio of ${PROFILE.name}, an experienced frontend engineer specializing in React, React Native, JavaScript, and scalable frontend architecture.`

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
  return tags.filter(Boolean).join('\n    ')
}
