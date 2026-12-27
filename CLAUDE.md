# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Additional notes

- Workflow: work on a feature branch and open a PR to `master`. Don't commit directly to `master`.
- Verify changes with `npm run build`. It typechecks, bundles and prerenders every route, so a render that crashes outside the browser fails here. Run `npm test` too.
- Blog posts are the `ALL_POSTS` array in `src/data/source/posts.ts`, newest first. `slug` must be unique (it's the `/blog/:slug` URL), `date` is ISO `YYYY-MM-DD`, and `body` is an array of paragraph strings. Reading time is computed. `draft: true` unpublishes a post. Case study pages (`ALL_CASE_PAGES` in `source/case-pages.ts`) use `draft` the same way; projects (`source/projects.ts`) use `hidden: true`. Never import `src/data/source/*` from app code: that ships drafts to visitors.
- Copy style: American spelling; use colons or parentheses for lists and asides, not commas.
- Resume: `public/SalmanResume.pdf` is the only resume file (`PROFILE.resume`). To update it, replace that file; don't add versioned copies.
- If you add, remove or rename a Home section, also update `NAV_LINKS` in `content.ts`. The sitemap and `feed.xml` are generated from `src/seo.ts`; don't recreate `public/sitemap.xml`.
