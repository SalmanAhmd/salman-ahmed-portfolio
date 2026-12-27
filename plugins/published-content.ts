import { fileURLToPath } from 'node:url'
import { runnerImport, type Plugin } from 'vite'
import type { CasePageSource } from '../src/data/source/case-pages'
import type { BlogPostSource } from '../src/data/source/posts'
import type { ProjectSource } from '../src/data/source/projects'

const source = (name: string) => fileURLToPath(new URL(`../src/data/source/${name}.ts`, import.meta.url))
const FILES = { posts: source('posts'), cases: source('case-pages'), projects: source('projects') }

const WORDS_PER_MINUTE = 230

function readingTime(body: string[]): string {
  const words = body.join(' ').split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`
}

const load = async <T>(file: string) => (await runnerImport<T>(file)).module
const emit = (values: Record<string, unknown>) =>
  Object.entries(values)
    .map(([name, value]) => `export const ${name} = ${JSON.stringify(value)}`)
    .join('\n')

const publishedPosts = async () =>
  (await load<{ ALL_POSTS: BlogPostSource[] }>(FILES.posts)).ALL_POSTS.filter((post) => !post.draft)
const publishedCases = async () =>
  (await load<{ ALL_CASE_PAGES: CasePageSource[] }>(FILES.cases)).ALL_CASE_PAGES.filter((page) => !page.draft)

const MODULES: Record<string, () => Promise<string>> = {
  /** Listings: everything the home page, blog index and sitemap need. */
  'virtual:published': async () => {
    const { ALL_PROJECTS } = await load<{ ALL_PROJECTS: ProjectSource[] }>(FILES.projects)
    return emit({
      POSTS: (await publishedPosts()).map(({ draft: _draft, body, ...post }) => ({
        ...post,
        readingTime: readingTime(body),
      })),
      CASE_PAGES: (await publishedCases()).map(({ draft: _draft, sections: _sections, ...page }) => page),
      PROJECTS: ALL_PROJECTS.filter((project) => !project.hidden),
    })
  },
  /** Full text, imported only by the lazy page that shows it. */
  'virtual:post-bodies': async () =>
    emit({ POST_BODIES: Object.fromEntries((await publishedPosts()).map((post) => [post.slug, post.body])) }),
  'virtual:case-sections': async () =>
    emit({ CASE_SECTIONS: Object.fromEntries((await publishedCases()).map((page) => [page.slug, page.sections])) }),
}

/**
 * Serves posts, projects and case studies as virtual modules holding published
 * content only. Filtering in app code would still ship the drafts to visitors.
 */
export function publishedContent(): Plugin {
  return {
    name: 'published-content',
    resolveId: (id) => (id in MODULES ? `\0${id}` : undefined),
    async load(id) {
      const build = id.startsWith('\0') ? MODULES[id.slice(1)] : undefined
      if (!build) return
      for (const file of Object.values(FILES)) this.addWatchFile(file)
      return build()
    },
    handleHotUpdate({ file, server }) {
      if (!Object.values(FILES).includes(file)) return
      for (const id of Object.keys(MODULES)) {
        const module = server.moduleGraph.getModuleById(`\0${id}`)
        if (module) server.moduleGraph.invalidateModule(module)
      }
      server.ws.send({ type: 'full-reload' })
      return []
    },
  }
}
