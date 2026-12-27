# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: hiring decision-makers.** Recruiters, engineering managers and heads of engineering evaluating Salman Ahmed Ansari for senior or lead frontend roles. They arrive from a resume, LinkedIn or a referral, skim fast, and decide whether to reach out. Their job: judge seniority, scope and judgment in a few minutes.
- **Secondary: engineering peers.** Frontend engineers who arrive through the Notes/blog or GitHub and read for the thinking. Their job: learn something specific and decide whether the author is worth following.

## Product Purpose

A personal portfolio that shows how Salman thinks about and builds frontend systems at scale, not just what he has shipped. Success means a hiring visitor contacts him or downloads the resume, and a peer reads a note to the end.

## Positioning

Craft and engineering in equal weight. The site itself is meant as evidence: an interface built with visual and interaction care, carrying real architecture work behind it (a multi-tenant InsurTech platform: 9M+ users, 12 client organizations (11 insurance brokers, 1 insurer), 300+ modules, 550+ routes). A generic developer portfolio shows a screenshot grid; this one explains systems and proves craft in its own build.

## Operating Context

- Visitors usually come from a resume link, LinkedIn or a shared blog post, often on mobile, and spend minutes, not hours.
- Hiring visitors scan: role, scope, case study, experience, contact. Peers read: `/blog` and `/blog/:slug`.
- `/play` is an optional side quest (a terminal-style Snake game), not part of the evaluation path.

## Capabilities and Constraints

- Routes: `/` (Home: case study, experience with career timeline, work, about, GitHub activity, engineering stack, notes, contact; the Snake game is linked from the footer), `/work/:slug` (case studies), `/blog`, `/blog/:slug`, `/play`, and a 404.
- Static site: React 19 + TypeScript + Tailwind v4, prerendered to HTML at build time and deployed to GitHub Pages at salman-ahmed.site. No backend, no forms that post data; contact is by email/LinkedIn links.
- Prerendered content must stay readable with JavaScript disabled. Render must be deterministic between build and browser (no `window`, time or randomness during render).
- All copy lives in `src/data/content.ts` and `src/data/source/`. Copy style: American spelling; colons or parentheses for lists and asides.
- Visual direction (fonts, palette, motion) is **not locked**: the owner has left it open, so future work may change it with good reason. The current implementation is the incumbent.

## Brand Commitments

- Name: Salman Ahmed Ansari. Role: Sr. Lead Engineer, Frontend at FynTune Solution Private Limited (since June 2020), Mumbai.
- Voice: first person, precise and plain; explains the reasoning behind decisions rather than listing buzzwords.

## Evidence on Hand

- Case study pages: `ALL_CASE_PAGES` in `src/data/source/case-pages.ts`.
- Project screenshots (public pages only): `public/work/`.
- The hero demo (`DEMO` in `content.ts`) uses invented clients and says so. Keep that label.
- Case study metrics, architecture layers and challenges: `CASE_METRICS`, `CASE_LAYERS`, `CASE_CHALLENGES` in `src/data/content.ts`.
- Career timeline (`JOURNEY`), experience points, stack, and projects (Employee Benefit Platform, React Native apps, Life OS, Finance OS, LinkCraft; others are `hidden`) in `content.ts` and `source/projects.ts`.
- Blog posts in `ALL_POSTS` (`src/data/source/posts.ts`).
- Live GitHub activity: `public/github-snapshot.json`, `src/data/github-totals.json`. Show the calendar only, not contribution totals.
- Resume: `public/SalmanResume.pdf`.
- **Absent, do not fabricate:** testimonials, client logos, employer screenshots of internal products, or metrics beyond those in `content.ts`.

## Product Principles

1. The site is the proof: its own craft and performance are part of the argument.
2. Respect a hiring visitor's time: role, scope and a way to reach out must be findable in seconds.
3. Explain systems, not just outcomes: show the reasoning behind architecture decisions.
4. Every claim is real and sourced from `content.ts`; nothing is inflated or invented.
5. Depth is opt-in: the scan path stays short and the essays and case study reward a closer read.
