// Turns the client build in dist/ into one static HTML file per route, plus
// 404.html and sitemap.xml. Runs after `vite build` and `vite build --ssr`.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = `${root}dist`
const ssrEntry = `${root}dist-ssr/entry-server.js`

const { render, getPages, NOT_FOUND_META, renderFeed, renderHead, canonicalUrl } = await import(
  pathToFileURL(ssrEntry).href
)

// The two faces in the first viewport. Their hashed names only exist after the build.
const PRELOAD = [/^schibsted-grotesk-latin-wght-normal-.*\.woff2$/, /^instrument-serif-latin-400-italic-.*\.woff2$/]
const assets = await readdir(`${dist}/assets`)
const preloads = PRELOAD.map((pattern) => {
  const file = assets.find((name) => pattern.test(name))
  if (!file) throw new Error(`No built font matches ${pattern}`)
  return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`
})

const template = (await readFile(`${dist}/index.html`, 'utf8')).replace(
  '</head>',
  () => `  ${preloads.join('\n    ')}\n  </head>`,
)
const HEAD = /<!--page-head:start-->[\s\S]*?<!--page-head:end-->/
if (!HEAD.test(template) || !template.includes('<div id="root"><!--app-html--></div>')) {
  throw new Error('index.html is missing the <!--page-head--> or <!--app-html--> placeholders')
}

async function writePage(file, page, { route, indexable = true } = {}) {
  const appHtml = await render(page.path)
  const html = template
    .replace(HEAD, () => renderHead(page, { indexable }))
    .replace(
      '<div id="root"><!--app-html--></div>',
      () => `<div id="root"${route ? ` data-route="${route}"` : ''}>${appHtml}</div>`,
    )
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

const pages = getPages()
for (const page of pages) {
  const file = page.path === '/' ? `${dist}/index.html` : `${dist}${page.path}/index.html`
  await writePage(file, page, { route: page.path })
}

// GitHub Pages serves 404.html for unknown paths. No data-route: the client
// renders it from scratch so the router decides what the URL shows.
await writePage(`${dist}/404.html`, NOT_FOUND_META, { indexable: false })

const today = new Date().toISOString().slice(0, 10)
const urls = pages
  .filter((page) => page.priority !== undefined)
  .map(
    (page) => `  <url>
    <loc>${canonicalUrl(page.path)}</loc>
    <lastmod>${page.publishedTime ?? today}</lastmod>
    <priority>${page.priority.toFixed(1)}</priority>
  </url>`,
  )
await writeFile(
  `${dist}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
)

await writeFile(`${dist}/feed.xml`, renderFeed())

await rm(`${root}dist-ssr`, { recursive: true, force: true })
console.log(`Prerendered ${pages.length} pages + 404.html, feed.xml, sitemap with ${urls.length} URLs`)
