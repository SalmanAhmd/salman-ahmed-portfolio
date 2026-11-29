# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Additional notes

- Workflow: work on a feature branch and open a PR to `master`. Don't commit directly to `master`.
- Verify changes with `npm run build`. It runs `tsc -b` first, so it catches type errors as well as bundling errors. There are no tests.
- Blog posts are the `POSTS` array in `src/data/content.ts`, newest first. `slug` must be unique (it's the `/blog/:slug` URL), `date` is ISO `YYYY-MM-DD`, and `body` is an array of paragraph strings.
- Resume: `public/SalmanResume.pdf` is the live file (`PROFILE.resume`). To update the resume, replace that file. `SalmanResumev1.pdf` and `SalmanResumev2.pdf` are archives; leave them alone.
- If you add, remove or rename a Home section, also update `NAV_LINKS` in `content.ts` and `public/sitemap.xml`.
