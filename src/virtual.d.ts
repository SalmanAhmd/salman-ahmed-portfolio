/**
 * Built by plugins/published-content.ts from src/data/source/*.ts.
 * Uses the type-only `@source` alias (tsconfig paths): relative imports silently
 * resolve to `any` inside an ambient module.
 */
declare module 'virtual:published' {
  import type { CasePageSource, CasePageSection } from '@source/case-pages'
  import type { BlogPostSource } from '@source/posts'
  import type { ProjectSource } from '@source/projects'

  export type { CasePageSection }
  export type BlogPost = Omit<BlogPostSource, 'draft' | 'body'> & { readingTime: string }
  export type CasePage = Omit<CasePageSource, 'draft' | 'sections'>
  export type Project = ProjectSource

  export const POSTS: BlogPost[]
  export const CASE_PAGES: CasePage[]
  export const PROJECTS: Project[]
}

declare module 'virtual:post-bodies' {
  export const POST_BODIES: Record<string, string[]>
}

declare module 'virtual:case-sections' {
  import type { CasePageSection } from '@source/case-pages'
  export const CASE_SECTIONS: Record<string, CasePageSection[]>
}
