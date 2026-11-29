# AGENTS.md

## Commands

```bash
npm run dev        # Start Vite dev server
npm run typecheck  # tsc --noEmit (strict, noUnusedLocals/Parameters)
npm run build      # tsc -b && vite build — required before deploy
npm run deploy     # gh-pages -d dist
npm run lint       # oxlint src (config: .oxlintrc.json)
```

- No test suite, no CI. Linting uses oxlint, not ESLint, because typescript-eslint doesn't support TypeScript 7 yet.
- Deploy is manual: `npm run deploy` builds and pushes `dist/` to the `gh-pages` branch.
- The site is served at `https://salman-ahmed.site/` — the custom domain is set via `public/CNAME`, and the Vite `base` and `package.json` `homepage` both point at the root (`/`).

## Architecture

React 19 + TypeScript + Tailwind app using `HashRouter` (`src/main.tsx`). Routes in `src/App.tsx`: `/` (Home), `/blog`, `/blog/:slug`, `/play`, and a `*` NotFound. Home sections (`about`, `work`, `experience`, `engineering`, `notes`, `contact`) are reached with router links like `<Link to="/#work">`; `ScrollManager` in `App.tsx` scrolls to the element whose `id` matches the hash.

## Content

All site content (bio, journey, experience, projects, blog posts, stack) lives in `src/data/content.ts` as typed constants. Edit there — do not hardcode copy into components.

## Conventions

- Tailwind design tokens: `ink`, `paper`, `line`, `panel`, `accent` color families (see the `@theme` block in `src/index.css`). Use these, not arbitrary hex values.
- Styling is Tailwind CSS v4 via `@tailwindcss/vite`. There is no `tailwind.config.js` or PostCSS config — theme tokens, keyframes and animations are defined in the `@theme` block of `src/index.css`.
- Typography: Inter (sans), Instrument Serif (serif), JetBrains Mono (mono) — loaded in `index.html`.
- Reveal animations: wrap sections in `<Reveal>` from `./components/Reveal`.
