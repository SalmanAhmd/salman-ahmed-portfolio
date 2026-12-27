import { describe, expect, it } from 'vitest'
import { POST_BODIES } from 'virtual:post-bodies'
import { CASE_SECTIONS } from 'virtual:case-sections'
import { getPages, render, renderFeed, renderHead } from '../src/entry-server'
import { ADAPTER_FIGURE, BUILD_TIMES, CASE_PAGES, DEMO, POSTS, PROJECTS } from '../src/data/content'
import { ALL_CASE_PAGES } from '../src/data/source/case-pages'
import { ALL_POSTS } from '../src/data/source/posts'
import { ALL_PROJECTS } from '../src/data/source/projects'

const pages = getPages()

describe('published content', () => {
  it('has unique page paths and project ids', () => {
    const paths = pages.map((page) => page.path)
    expect(new Set(paths).size).toBe(paths.length)
    const ids = PROJECTS.map((project) => project.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('leaves drafts out', () => {
    expect(CASE_PAGES.some((page) => 'draft' in page)).toBe(false)
    expect(POSTS.some((post) => 'draft' in post)).toBe(false)
    expect(PROJECTS.some((project) => project.hidden)).toBe(false)
  })

  // Everything the browser can load comes from these modules, so a draft found here is public.
  it('ships no draft or hidden text to the browser', () => {
    const shipped = JSON.stringify([POSTS, CASE_PAGES, PROJECTS, POST_BODIES, CASE_SECTIONS])
    const unpublished = [
      ...ALL_POSTS.filter((post) => post.draft),
      ...ALL_CASE_PAGES.filter((page) => page.draft),
      ...ALL_PROJECTS.filter((project) => project.hidden),
    ]
    expect(unpublished.length).toBeGreaterThan(0)
    for (const item of unpublished) expect(shipped).not.toContain(JSON.stringify(item.title))
  })

  it('has text for every published post and case study', () => {
    for (const post of POSTS) expect(POST_BODIES[post.slug].length).toBeGreaterThan(0)
    for (const page of CASE_PAGES) expect(CASE_SECTIONS[page.slug].length).toBeGreaterThan(0)
  })

  it('attaches case study figures to pages that exist', () => {
    const slugs = CASE_PAGES.map((page) => page.slug)
    expect(slugs).toContain(BUILD_TIMES.caseSlug)
    expect(slugs).toContain(ADAPTER_FIGURE.caseSlug)
  })

  it('labels every module and permission used by a demo client', () => {
    for (const client of DEMO.clients) {
      for (const id of client.modules) expect(DEMO.modules).toHaveProperty([id])
      for (const id of [...client.can.employee, ...client.can.hr]) expect(DEMO.actions).toHaveProperty([id])
    }
  })
})

describe('prerendered pages', () => {
  it.each(pages.map((page) => page.path))('%s is readable without JavaScript', async (path) => {
    const html = await render(path)
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
    // React marks content that only a script can reveal with a hidden S:<n> block.
    expect(html).not.toMatch(/hidden id="S:/)
  })

  it('home links to every case study page', async () => {
    const html = await render('/')
    for (const page of CASE_PAGES) expect(html).toContain(`href="/work/${page.slug}"`)
  })

  it('shows the not-found page for an unknown case study', async () => {
    expect(await render('/work/unknown')).toContain('This page doesn’t exist.')
  })
})

describe('metadata', () => {
  it('lists every note in the feed', () => {
    const feed = renderFeed()
    expect(feed.match(/<item>/g)).toHaveLength(POSTS.length)
    for (const post of POSTS) expect(feed).toContain(`/blog/${post.slug}/`)
  })

  it('gives notes article structured data that parses', () => {
    const page = pages.find((item) => item.publishedTime)!
    const json = renderHead(page).match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1]
    expect(JSON.parse(json ?? '')).toMatchObject({ '@type': 'BlogPosting', datePublished: page.publishedTime })
  })
})
