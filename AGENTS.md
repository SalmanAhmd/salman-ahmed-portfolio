# AGENTS.md

## Commands

```bash
npm run dev        # Start Vite dev server
npm run typecheck  # tsc --noEmit (strict, noUnusedLocals/Parameters)
npm run build      # typecheck, client + SSR build, then prerender every route — required before deploy
npm run deploy     # refresh GitHub snapshot, build, gh-pages -d dist
npm run snapshot   # refresh public/github-snapshot.json + src/data/github-totals.json
npm run lint       # oxlint src (config: .oxlintrc.json)
```

- No test suite, no CI. Linting uses oxlint, not ESLint, because typescript-eslint doesn't support TypeScript 7 yet.
- Deploy is manual: `npm run deploy` builds and pushes `dist/` to the `gh-pages` branch.
- The site is served at `https://salman-ahmed.site/` — the custom domain is set via `public/CNAME`, and the Vite `base` and `package.json` `homepage` both point at the root (`/`).

## Architecture

React 19 + TypeScript + Tailwind app using `BrowserRouter`, prerendered to static HTML at build time. Routes in `src/App.tsx`: `/` (Home, eager), `/blog`, `/blog/:slug`, `/play`, and a `*` NotFound (all `React.lazy`). Home sections (in page order: `case-study`, `experience`, `work`, `about`, `github`, `engineering`, `notes`, `contact`) are reached with links like `<Link to="/#work">`; `ScrollManager` in `App.tsx` scrolls to the element whose `id` matches the hash.

Prerendering:
- `src/entry-server.tsx` renders a route with `StaticRouter`; `scripts/prerender.mjs` writes `dist/<route>/index.html`, `dist/404.html` and `dist/sitemap.xml`.
- Per-page `<head>` tags (title, description, canonical, OG, article meta) come from `src/seo.ts` and replace the `<!--page-head:start-->…<!--page-head:end-->` block in `index.html`. A new route must be added to `getPages()` there, or it gets no HTML file or sitemap entry.
- `src/main.tsx` hydrates when `#root[data-route]` matches the URL; otherwise (404.html) it renders from scratch. It also redirects old hash-router URLs (`/#/blog/<slug>`, `/#/#work`).
- Render must match between build and browser: don't read `window`, `localStorage`, `matchMedia`, `Math.random` or the current time during render. For dates use `BUILD_DATE` from `content.ts` (one timestamp per build, injected via `define` in `vite.config.ts`). Use effects, `usePrefersReducedMotion` (`useSyncExternalStore`), or render client-only like `SnakeGame` in `pages/Play.tsx`.

## Content

All site content (bio, journey, experience, projects, blog posts, stack) lives in `src/data/content.ts` as typed constants. Edit there — do not hardcode copy into components.

## Conventions

- Tailwind design tokens: `ink`, `paper`, `line`, `panel`, `accent` color families (see the `@theme` block in `src/index.css`). Use these, not arbitrary hex values.
- Styling is Tailwind CSS v4 via `@tailwindcss/vite`. There is no `tailwind.config.js` or PostCSS config — theme tokens, keyframes and animations are defined in the `@theme` block of `src/index.css`.
- Typography: Inter Variable (sans), Instrument Serif (serif), JetBrains Mono (mono), self-hosted via `@fontsource` imports in `src/main.tsx`.
- Reveal animations: wrap sections in `<Reveal>` from `./components/Reveal`. Hidden-before-reveal styles are scoped to `.js` (set by an inline script in `index.html`), so prerendered content stays visible without JS.

## Design work

- Design context lives in `PRODUCT.md` (audience, positioning, constraints) and `DESIGN.md` (visual system; sidecar in `.impeccable/design.json`). Read them before UI changes.
- The Impeccable skill is installed in `.claude/skills/impeccable`; use `/impeccable <command>` (`audit`, `critique`, `polish`, `typeset`, `layout`, …) for design work.
- Full detector scan: `npm run build && npx impeccable detect dist/` (scanning `src/` only runs the regex rules).
