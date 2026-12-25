import { describe, expect, it } from 'vitest'
import { getPages, render } from '../src/entry-server'
import { CASE_PAGES, POSTS, PROJECTS } from '../src/data/content'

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
