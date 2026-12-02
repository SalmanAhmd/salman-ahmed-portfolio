import githubTotals from './github-totals.json'

/** Build date, injected by Vite (`define` in vite.config.ts) so prerendered HTML and the browser agree. */
export const BUILD_DATE = new Date(__BUILD_DATE__)

const CAREER_START = new Date(2020, 5, 1) // June 2020, joined FynTune

/** Completed half-years between two dates, e.g. June 2020 → December 2026 is 6.5. */
function halfYearsSince(start: Date, now: Date): number {
  const months =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth()) -
    (now.getDate() < start.getDate() ? 1 : 0)
  return Math.floor(Math.max(0, months) / 6) / 2
}

/** Career length at build time, as shown on the site: "6.5", then "7" from June 2027. */
export const CAREER_YEARS = halfYearsSince(CAREER_START, BUILD_DATE)

export const PROFILE = {
  name: 'Salman Ahmed Ansari',
  role: 'Sr. Lead Engineer, Frontend',
  location: 'Mumbai, Maharashtra, India',
  experience: `${CAREER_YEARS}+ years building production software`,
  email: 'developer.salmanahmed@gmail.com',
  github: 'https://github.com/SalmanAhmd',
  linkedin: 'https://www.linkedin.com/in/ansari-salman',
  company: 'FynTune Solution Private Limited',
  since: 'June 2020',
  resume: '/SalmanResume.pdf',
} as const

/** Section numbers shown in each section's eyebrow label, in page order. */
export const SECTION_NUMBERS = {
  caseStudy: '01',
  experience: '02',
  work: '03',
  about: '04',
  github: '05',
  engineering: '06',
  notes: '07',
  contact: '08',
} as const

/** Primary nav, in page order. `section` keys into SECTION_NUMBERS for the mobile menu. */
export const NAV_LINKS = [
  { id: 'case-study', label: 'Case study', section: 'caseStudy' },
  { id: 'experience', label: 'Experience', section: 'experience' },
  { id: 'work', label: 'Work', section: 'work' },
  { id: 'about', label: 'About', section: 'about' },
  { id: 'notes', label: 'Notes', section: 'notes' },
] as const satisfies readonly { id: string; label: string; section: keyof typeof SECTION_NUMBERS }[]

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const HERO = {
  /** Rendered one per line; the last line ends with the italic emphasis word. */
  headlineLines: ['Twelve insurers.', '9M+ users.', 'One'],
  emphasis: 'frontend',
  intro:
    'a senior lead frontend engineer in Mumbai, focused on React, React Native, JavaScript and frontend architecture.',
  primaryCta: 'View the case study',
  contactCta: 'Get in touch',
  focusLine: 'React · React Native · Architecture',
} as const

/* ------------------------------------------------------------------ */
/* Section headings                                                    */
/* ------------------------------------------------------------------ */

/** Eyebrow label, headline and optional intro for each light Home section. */
export const SECTION_COPY = {
  experience: {
    label: 'Experience',
    title: 'Where the depth was built.',
    intro:
      'At FynTune I’ve worked on the same hard problem for years: a benefits platform that keeps growing in tenants, rules and surface area. The work naturally moved from writing features to deciding how features get written.',
  },
  work: {
    label: 'Selected work',
    title: 'Things I have actually built and shipped.',
    intro:
      'Work that shows how I operate: production mobile applications and personal products I designed and shipped on my own.',
  },
  about: {
    label: 'About',
    title: 'I enjoy the part of frontend where the problem is',
    emphasis: 'structural',
  },
  engineering: {
    label: 'Engineering stack',
    title: 'The instruments, honestly labeled.',
    intro:
      'No bars, no percentages. Just the tools I work with daily, with a note on where each one earns its place.',
  },
  notes: {
    label: 'Notes',
    title: 'Writing, when it’s worth writing.',
    intro:
      'Short pieces on the things I keep re-explaining to teams: architecture decisions, performance trade-offs and lessons from a codebase that got big.',
  },
} as const

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const ABOUT = {
  bio: [
    `I joined ${PROFILE.company} in 2020 as a founding frontend engineer and helped build a digital employee-benefits and insurance platform from the ground up. Over the years, I’ve worked across product delivery, frontend architecture, mobile engineering, and engineering leadership for enterprise InsurTech products.`,
    'My focus is on building large-scale, multi-tenant platforms that remain maintainable as team size, product scope, and business rules grow. I care about architecture, product clarity, performance, and creating systems that teams can extend without creating accidental complexity.',
  ],
  quote: '“Complexity should live in the architecture, not in the developer’s head.”',
  facts: [
    ['Focus', 'React · React Native'],
    ['Domain', 'InsurTech platforms'],
  ],
  principles: [
    {
      title: 'Complexity belongs in the architecture',
      body: 'Not in the developer’s head, not in a wiki page, not in a Slack thread. If a system only works when the right person is in the room, the design is unfinished.',
    },
    {
      title: 'Performance is a product decision',
      body: 'Bundle size, render cost and route weight shape whether people trust the product. They are engineering work with product consequences.',
    },
    {
      title: 'Reuse has to be earned',
      body: 'Shared components and modules exist to remove real duplication. Abstraction that doesn’t pay for itself is just indirection.',
    },
    {
      title: 'Constraints come first',
      body: 'Team shape, data shape, deadlines and the existing system decide what “good” looks like. Architecture is choosing where complexity is allowed to live.',
    },
    {
      title: 'Accessibility is part of done',
      body: 'Keyboard paths, focus, semantics and contrast are not a final pass. They are how the interface is built in the first place.',
    },
    {
      title: 'Product thinking, not ticket thinking',
      body: 'The best frontend work happens with backend, product and design in the same conversation, before the implementation, not after it.',
    },
  ],
} as const

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const CONTACT = {
  label: 'Contact',
  title: 'Hiring for a senior frontend lead?',
  intro:
    'I’m actively looking for senior and lead frontend engineering roles, remote or in Mumbai. If you’re building a product where frontend architecture matters, I’d like to hear about it.',
  emailCta: 'Email me',
  resumeCta: 'View resume',
  copyEmail: 'Copy',
  copiedEmail: 'Copied',
  copyFailed: 'Copy failed: select the address',
} as const

/* ------------------------------------------------------------------ */
/* Hero figure                                                         */
/* ------------------------------------------------------------------ */

/** The hero figure draws CASE_LAYERS; these are its caption and hint. */
export const HERO_FIGURE = {
  caption: 'fig. 01 — one platform, six layers',
  hint: 'Select a layer to see how it works',
} as const

/* ------------------------------------------------------------------ */
/* Case study                                                          */
/* ------------------------------------------------------------------ */

export const CASE_STUDY = {
  label: 'Signature case study',
  title: 'Employee Benefit Platform',
  lead: 'Designing and scaling a multi-tenant employee benefits platform at FynTune.',
  intro:
    'One React application serving many insurance organizations their products, branding, permissions and rules without forking the codebase. The scale numbers below are only interesting because of what they force architecturally: every one of them changes how you load, split and structure a frontend.',
  stack: ['Multi-tenant', 'React', 'Vite', 'Lazy loading', 'Code review', 'Testing'],
} as const

export const CASE_METRICS = [
  {
    value: 9,
    suffix: 'M+',
    label: 'users',
    meaning:
      'Users across the platforms we ship to, a number that makes bundle size, render cost and route weight product concerns, not cosmetic ones.',
  },
  {
    value: 12,
    suffix: '',
    label: 'insurance organizations',
    meaning:
      'Tenants with different branding, products, permissions and rules, all served by one codebase instead of twelve forks.',
  },
  {
    value: 300,
    suffix: '+',
    label: 'modules',
    meaning:
      'Feature units with defined entry points and dependencies, so a screen composes modules instead of owning them.',
  },
  {
    value: 500,
    suffix: '+',
    label: 'routes',
    meaning:
      'A route graph large enough that naive eager loading stops being viable: routing, splitting and loading strategy become architecture.',
  },
] as const

export const CASE_LAYERS = [
  {
    id: 'tenant',
    title: 'Tenant',
    meta: 'entry',
    detail:
      'The request arrives with a tenant identity. Everything downstream (theme, product catalog, feature flags, navigation) resolves from it, so the shell never hard-codes which organization it is serving.',
  },
  {
    id: 'shell',
    title: 'Application Shell',
    meta: 'composition root',
    detail:
      'The persistent frame: routing, layout, navigation, tenant theme. It owns what is shared across every screen and stays deliberately thin so tenant-specific behavior enters through configuration, not conditionals scattered through components.',
  },
  {
    id: 'permissions',
    title: 'Permission Engine',
    meta: 'backend-driven',
    detail:
      'Permissions are read from the backend rather than guessed in the client. The engine translates them into capabilities the UI can ask about ("can this user see this block?"), so access control has a single source of truth.',
  },
  {
    id: 'features',
    title: 'Feature Modules',
    meta: '300+ units',
    detail:
      'Business workflows live here: enrollment, claims, benefits, admin tooling. Each module exposes a narrow surface and declares its own dependencies, which is what keeps a 500+ route application navigable for the team building it.',
  },
  {
    id: 'shared',
    title: 'Shared Components',
    meta: 'design system',
    detail:
      'Forms, tables, filters, empty states, domain widgets. The reuse layer that stops twelve tenants and hundreds of modules from drifting into twelve different visual and interaction languages.',
  },
  {
    id: 'api',
    title: 'API Layer',
    meta: 'contracts',
    detail:
      'Typed requests, normalization, caching boundaries and error handling in one place. Business rules that change frequently stay on the server; the frontend consumes the resolved rule instead of reimplementing it.',
  },
] as const

export const CASE_CHALLENGES = [
  {
    title: 'Multi-tenant frontend architecture',
    body: 'One platform serving twelve organizations and 9M+ users: tenant identity resolved at the shell, expressed through configuration and theming rather than forked codebases.',
  },
  {
    title: 'Separating broker and insurer applications',
    body: 'Defining the architectural boundaries that let broker and insurer applications live in independent repositories, for cleaner ownership, independent releases and a path to onboard new insurer partners.',
  },
  {
    title: 'Configuration-driven onboarding and rules',
    body: 'Products, branding, permissions and rules are configuration the platform reads, not code each client forks. Business rules resolve on the backend, so a pricing or eligibility change ships without a client release.',
  },
  {
    title: 'Backend-driven permissions & conditional UI',
    body: 'The client renders from capabilities it is given, not roles it assumes. Blocks, actions and routes appear only where the permission engine allows them.',
  },
  {
    title: '500+ routes, loaded on demand',
    body: 'Routes organized around feature ownership, with route-level code splitting, lazy loading and React Suspense keeping first paint small, and render cost reviewed continuously.',
  },
  {
    title: 'Reusable modules & design system',
    body: '300+ modules built from shared primitives so new workflows are assembled, not rebuilt, and visual consistency survives team growth.',
  },
  {
    title: 'Modernization without a freeze',
    body: 'React 16 → 18, Create React App → Vite, Vite 6 → 8, and React Hook Form v5 → v7 behind an internal adapter, staged so product delivery never stopped.',
  },
  {
    title: 'Dead code and duplication at scale',
    body: 'A repo-wide audit with jscpd, unimported and knip removed ~513 files and 83.6k lines. Combined with the Vite upgrade, initial build output fell from 16MB to 6MB, with builds of roughly 10 seconds.',
  },
  {
    title: 'Leading a frontend team of nine',
    body: 'Owning architecture, technical design, sprint planning, code quality and release management, with code review, CI checks and automated tests protecting critical workflows.',
  },
] as const

/** Role progression at FynTune, shown on the Experience card. Facts mirror JOURNEY. */
export const CAREER_LADDER = [
  { year: '2020', role: 'Founding frontend engineer', note: 'One of three engineers' },
  { year: '2023', role: 'Senior ReactJS Developer', note: 'Promoted' },
  { year: '2026', role: 'Sr. Lead Engineer, Frontend', note: 'Promoted, leads a team of nine' },
] as const

/* ------------------------------------------------------------------ */
/* Journey                                                             */
/* ------------------------------------------------------------------ */

export const JOURNEY = [
  {
    year: '2020',
    title: 'Joined FynTune as a founding frontend engineer',
    note: 'One of three engineers building a digital insurance and employee benefits platform from the ground up.',
  },
  {
    year: '',
    title: 'Built the platform foundation',
    note: 'Delivered 80+ business modules: claims, policy administration, enrollment, wellness and hospital discovery.',
  },
  {
    year: '',
    title: 'Shipped Travel Insurance in three months',
    note: 'Led a team of three to launch a new insurance line end to end.',
  },
  {
    year: '2021',
    title: 'First enterprise onboarding',
    note: 'Shipped the first client onto the platform and proved the multi-tenant model.',
  },
  {
    year: '',
    title: 'Configuration over customization',
    note: 'Designed the config-driven approach that let new clients onboard without forking the codebase.',
  },
  {
    year: '',
    title: 'Mobile launch',
    note: 'Led React Native employee apps to the Apple App Store and Google Play.',
  },
  {
    year: '2023',
    title: 'Promoted to Senior ReactJS Developer',
    note: 'Took ownership of frontend delivery, technical mentorship and product expansion for enterprise clients.',
  },
  {
    year: '',
    title: 'Scaled the team and the surface',
    note: 'Grew the team from 4 to 6; delivered 180+ modules across RFQ, plan management, E-Cashless claims, TPA and enrollment.',
  },
  {
    year: '2024',
    title: 'Modernized the stack',
    note: 'React 16 → React 18, dependency upgrades and React Router modernization.',
  },
  {
    year: '2025',
    title: 'Broker and insurer, separated',
    note: 'Split the two applications into independent repositories along clear architectural boundaries.',
  },
  {
    year: '2026',
    title: 'Promoted to Sr. Lead Engineer, Frontend',
    note: 'Leading 9 React engineers across architecture, engineering standards and delivery execution.',
  },
  {
    year: '',
    title: 'Cleaner codebase, faster builds',
    note: 'Removed ~513 files of dead code, moved React Hook Form to v7 behind an adapter, and upgraded Vite 6 → 8.',
  },
  {
    year: 'Now',
    title: 'Frontend architecture / system engineering',
    note: 'The direction the work keeps pulling toward: structure, boundaries and contracts at platform scale.',
  },
] as const

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

/** Role, scope, leadership and delivery breadth. Architecture work is told once, in CASE_CHALLENGES. */
export const EXPERIENCE_POINTS = [
  'Lead frontend engineering for a multi-tenant InsurTech platform serving 9M+ users across brokers, insurers, employers and employees.',
  'Own frontend architecture, technical strategy, engineering standards and delivery for 300+ business modules and 500+ routes spanning 12 insurance organizations.',
  'Manage and mentor a team of 9 React engineers (sprint planning, technical design, code quality, release management) and interview and hire frontend engineers.',
  'Partner with product leaders and enterprise clients (CEOs, CTOs and department heads) to turn complex insurance workflows into configurable solutions, owning delivery, production support and incident resolution.',
  'Delivered 180+ business modules across RFQ and plan management, E-Cashless claims, TPA portals, aviation insurance and flexible enrollment, integrating payment gateways, wellness platforms and TPAs.',
] as const

/* ------------------------------------------------------------------ */
/* Tech ecosystem                                                      */
/* ------------------------------------------------------------------ */

export type StackItem = { name: string; note?: string }

export const STACK: { group: string; caption: string; items: StackItem[] }[] = [
  {
    group: 'Core',
    caption: 'The daily instruments',
    items: [
      { name: 'React', note: 'Primary environment since 2020' },
      { name: 'React Native', note: 'Production mobile applications' },
      { name: 'JavaScript', note: 'Deep, everyday fluency' },
      { name: 'TypeScript' },
      { name: 'Vite', note: 'CRA → Vite migration, then Vite 8' },
    ],
  },
  {
    group: 'Architecture',
    caption: 'Where most decisions are made',
    items: [
      { name: 'Frontend Architecture' },
      { name: 'Design Systems' },
      { name: 'Modular Architecture' },
      { name: 'Multi-Tenant Applications' },
      { name: 'State Management' },
      { name: 'Routing' },
      { name: 'Permissions' },
    ],
  },
  {
    group: 'Performance',
    caption: 'Measured, then optimized',
    items: [
      { name: 'Code Splitting' },
      { name: 'Lazy Loading' },
      { name: 'React Suspense' },
      { name: 'Bundle Optimization' },
      { name: 'Image Optimization' },
      { name: 'Rendering Performance' },
    ],
  },
  {
    group: 'UI',
    caption: 'What users actually touch',
    items: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'Tailwind' },
      { name: 'MUI' },
      { name: 'Bootstrap' },
      { name: 'Responsive Design' },
      { name: 'Accessibility' },
      { name: 'React Hook Form', note: 'v5 → v7 behind an adapter' },
    ],
  },
  {
    group: 'Engineering',
    caption: 'How the work stays safe',
    items: [
      { name: 'Git' },
      { name: 'Testing' },
      { name: 'Code Review' },
      { name: 'CI/CD' },
      { name: 'API Integration' },
      { name: 'Dead-code analysis', note: 'jscpd · unimported · knip' },
      { name: 'Build tooling', note: 'Vite, bundle analysis' },
      { name: 'AI-assisted engineering', note: 'OpenCode for audits and migrations' },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Selected work                                                       */
/* ------------------------------------------------------------------ */

export type Project = {
  id: string
  title: string
  subtitle: string
  kind: 'Product' | 'Personal' | 'Freelance' | 'Team project'
  /** Short status shown after the kind, e.g. "Shipped" or "Prototype". */
  status: string
  aiAssisted?: boolean
  fromScratch?: boolean
  problem: string
  solution: string
  stack: string[]
  challenge: string
  outcome: string
  repo?: string
  href?: string
  demo?: string
  doc?: string
}

export const PROJECTS: Project[] = [
  {
    id: 'ebp',
    title: 'Employee Benefit Platform',
    subtitle: 'Large-scale InsurTech platform',
    kind: 'Product',
    status: 'Ongoing',
    fromScratch: true,
    problem:
      'Insurance organizations each need their own products, branding, permissions and rules, but maintaining separate frontends for every tenant does not scale in cost, quality or speed.',
    solution:
      'A multi-tenant React platform: tenant resolved at the shell, permissions read from the backend, business rules consumed as data, and 300+ feature modules composed into 500+ routes, with broker and insurer applications separated into independent repositories as it grew.',
    stack: ['React', 'JavaScript', 'Modular architecture', 'React Router', 'Vite', 'Testing'],
    challenge:
      'Keeping the system understandable as it grew: defining module boundaries, separating broker and insurer concerns, preventing tenant-specific conditionals from leaking everywhere, and holding performance steady across a route graph too large to load eagerly.',
    outcome:
      'Twelve organizations and 9M+ users served from one platform, now led by a team of nine engineers, with a structure that lets new products and workflows be assembled from existing modules instead of rebuilt.',
  },
  {
    id: 'rn',
    title: 'React Native Applications',
    subtitle: 'Production mobile applications',
    kind: 'Product',
    status: 'In production',
    fromScratch: true,
    problem:
      'Product workflows needed to reach mobile without splitting the team or duplicating business logic across platforms.',
    solution:
      'React Native applications sharing React conventions, component thinking and API contracts with the web platform, so the same engineering habits apply on both surfaces.',
    stack: ['React Native', 'React', 'JavaScript', 'API integration'],
    challenge:
      'Platform differences: navigation, performance characteristics, release cadence and device behavior all diverge from the web, while the product language must stay consistent.',
    outcome:
      'Employee-facing apps shipped to production on the Apple App Store and Google Play, with a shared mental model across web and mobile that kept the team able to move between surfaces.',
  },
  {
    id: 'life-os',
    title: 'Life OS',
    subtitle: 'Personal operating system',
    kind: 'Personal',
    status: 'Shipped',
    aiAssisted: true,
    problem:
      'Tasks, events, goals, habits, notes and journaling each live in separate apps, so nothing connects, and the overhead of switching tools eats the time they were meant to save.',
    solution:
      'A Next.js application that brings tasks, events, goals, habits, notes and journal into a single flow, so the day can be planned, tracked and reflected on in one place.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Prisma',
      'PostgreSQL',
      'NextAuth',
      'Radix UI',
      'React Hook Form',
      'Zod',
    ],
    challenge:
      'Designing one coherent model for very different content types (a habit is not a note is not a task), while keeping it fast and simple as the data grows.',
    outcome:
      'A live system for tracking and managing tasks, events, goals, habits, notes and journal, deployed on Vercel and in daily use.',
    repo: 'https://github.com/SalmanAhmd/life-os',
    href: 'https://life-os.salman-ahmed.site/',
    demo: 'https://app.trupeer.ai/view/IwNd2CqUc/life-os-feature-tour',
  },
  {
    id: 'finance-os',
    title: 'Finance OS',
    subtitle: 'Private household finance tracker',
    kind: 'Personal',
    status: 'In daily use',
    aiAssisted: true,
    problem:
      'Household money lived in scattered Notion tables and spreadsheets, where typed totals could quietly drift from the line items behind them.',
    solution:
      'A Next.js app where every total is computed from line items: a monthly Check Book, income, holdings with live prices (stocks, mutual funds, crypto), a dashboard with net-worth snapshots, JSON/CSV export and an installable PWA.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'PostgreSQL',
      'Drizzle',
      'Auth.js',
      'Zod',
      'Vitest',
      'Playwright',
    ],
    challenge:
      'Handling money exactly (integer paise, fixed-precision columns, Indian digit grouping) while keeping a private app locked down: the sign-in allowlist is re-checked on every page, data call and server action.',
    outcome:
      'A private two-user app that replaced the Notion setup, with a tested calculation layer and a one-time import path. The live site is sign-in only, restricted to two accounts.',
    repo: 'https://github.com/SalmanAhmd/personal-finance',
    href: 'https://personal-finance.salman-ahmed.site',
  },
  {
    id: 'linkcraft',
    title: 'LinkCraft',
    subtitle: 'QR code generator and URL shortener',
    kind: 'Personal',
    status: 'Shipped',
    aiAssisted: true,
    problem:
      'Short links and QR codes are usually handled by separate tools, each with its own account, limits and tracking, so managing them becomes fragmented.',
    solution:
      'A full-stack monorepo: a React client for generating QR codes and shortening URLs, backed by an Express API with SQLite persistence, with shared tooling, tests and typechecking across both workspaces.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'SQLite', 'Vitest'],
    challenge:
      'Keeping the client and server in one workspace with shared tooling, tests, typechecking and database migrations, and deploying the result reliably.',
    outcome:
      'A shipped QR code generator and URL shortener, deployed on Render. It runs on the free tier, so the first visit can take around 30 seconds to wake up.',
    repo: 'https://github.com/SalmanAhmd/qr-code',
    href: 'https://qr-code-h7dg.onrender.com/',
  },
  {
    id: 'mac-clipboard',
    title: 'ClipVault',
    subtitle: 'Mac clipboard history manager',
    kind: 'Personal',
    status: 'Desktop app',
    aiAssisted: true,
    problem:
      'Copied text and other clipboard content is easy to lose when a new copy replaces it, making it difficult to retrieve something copied earlier.',
    solution:
      'A fast, local-only desktop application that keeps clipboard history available to browse and reuse.',
    stack: ['Tauri 2', 'React 19', 'TypeScript', 'Vite 8'],
    challenge:
      'Building a responsive desktop experience for clipboard history while keeping clipboard data local to the device.',
    outcome: 'A desktop clipboard history manager focused on fast access and local-only storage.',
    repo: 'https://github.com/SalmanAhmd/mac-clipboard',
  },
  {
    id: 'phunny-tools',
    title: 'Phunny Tools',
    subtitle: 'Playful web utilities',
    kind: 'Personal',
    status: 'Shipped',
    aiAssisted: true,
    problem:
      'Everyday utilities promise to make things easier, but often quietly make them worse, and nothing pokes fun at that.',
    solution:
      'A set of playful web tools, from PDF handling to zip files, that work hard at doing absolutely nothing, polished enough to be genuinely fun to share.',
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'React Router',
      'JSZip',
      'PDF.js',
    ],
    challenge:
      'Making the joke land on first use: it has to be fast, obvious and shareable, without becoming a chore to build or maintain.',
    outcome:
      'A shipped, shareable web tool that people open for a laugh, and that shows a small product built end to end.',
    repo: 'https://github.com/SalmanAhmd/phunny-tools',
    href: 'https://phunny-tools.salman-ahmed.site/',
  },
  {
    id: 'salah',
    title: 'Salah Mumbai',
    subtitle: 'Prayer times app for Android',
    kind: 'Personal',
    status: 'Shipped',
    aiAssisted: true,
    problem:
      'A personal need: reliable prayer times for Mumbai, with reminders, goal tracking and a history of one’s own observance, in a calm, focused interface.',
    solution:
      'An Android application covering prayer times, reminders, goals and prayer history, built and published as a personal product.',
    stack: ['Android', 'Mobile UI', 'Local data', 'Notifications'],
    challenge:
      'Designing for daily use: correct timing, dependable reminders and an interface that stays out of the way every single day.',
    outcome:
      'A shipped Android application in daily use, with a landing page on the web.',
    href: 'http://salah.salman-ahmed.site/',
  },
  {
    id: 'locking-popping',
    title: 'Locking Popping',
    subtitle: 'Retro rhythm battle game',
    kind: 'Personal',
    status: 'Shipped',
    aiAssisted: true,
    problem:
      'A quick, playful idea: two dancers face off in a battle, decided in the moment rather than across a long session.',
    solution:
      'A retro underground locking vs popping rhythm battle game: players pick moves and the outcome is judged on the spot, light enough for a break and replayable enough to share.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Vitest'],
    challenge:
      'Keeping the battle readable and responsive in the browser: timing, animation and input feel matter far more than any feature list.',
    outcome:
      'A shipped, playable browser game with a clear battle loop that runs in any modern browser.',
    repo: 'https://github.com/SalmanAhmd/locking-popping',
    href: 'https://locking-popping.salman-ahmed.site/',
  },
  {
    id: 'superbond',
    title: 'Superbond',
    subtitle: 'Decentralized bond market on Solana',
    kind: 'Freelance',
    status: 'Not live',
    fromScratch: true,
    problem: 'Bond markets are opaque and hard to access. Superbond set out to make it possible for consumers to buy, trade and store yield-generating bonds on the Solana network: a decentralized bonds exchange that gives customers access to DeFi marketplaces while ensuring their bonds or non-fungible tokens are properly valued.',
    solution: 'Designed and implemented the React API layer that connects the frontend to the Solana-based decentralized bond market, letting users interact with yield-generating bonds and NFTs through a web interface.',
    stack: ['React', 'Solana', 'Web3 API', 'DeFi'],
    challenge: 'Bridging a traditional React frontend with a decentralized Solana backend: handling wallet integration, on-chain data, and bond/NFT valuation flows in a seamless way.',
    outcome: 'A functional React interface for buying, trading and storing yield-generating bonds on the Solana network. Not currently live.',
  },
  {
    id: 'agricom',
    title: 'Agricom',
    subtitle: 'Agriculture marketplace connecting farmers, sellers and consumers',
    kind: 'Team project',
    status: 'Prototype',
    fromScratch: true,
    problem:
      'Farmers in India are not getting a fair price for their products because of contractors sitting between them and buyers. The aim was to bring the whole agriculture industry onto a single platform so farmers, sellers and consumers can trade directly.',
    solution:
      'A full-stack marketplace built with React and Redux on the frontend and Node.js with Express on the backend, with PostgreSQL and MongoDB as data stores. It removes the contractor middleman: farmers can buy farming needs from sellers and sell their produce directly to consumers, with chat, Google OAuth login, profiles, cart and checkout, billing, orders with email acknowledgement, and a blog page.',
    stack: ['React', 'Redux', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Heroku', 'Cloudinary'],
    challenge:
      'Designing role-based experiences for farmers, sellers and consumers, each with their own profiles, inventory and flows, while keeping the marketplace, chat, payments and order acknowledgement consistent across the platform.',
    outcome:
      'A working agriculture marketplace prototype, built with a teammate, connecting farmers, sellers and consumers, with roles, profiles, cart, checkout, orders, chat and a blog page.',
    repo: 'https://github.com/SalmanAhmd/Salman-Sitanshu-Kissan-Junction-au4',
    demo: 'https://drive.google.com/file/d/1SRzREnaXyMat04TImXR2F4BvqUiT-MBB/view?usp=sharing',
    doc: 'https://docs.google.com/document/d/1SH3liTO59viYvGi6V7J5R95MmqyycTOOl1jeo8YNKNY/edit?tab=t.0',
  },
]

/* ------------------------------------------------------------------ */
/* Blog                                                                */
/* ------------------------------------------------------------------ */

type BlogPostSource = {
  slug: string
  title: string
  summary: string
  date: string
  tags: string[]
  body: string[]
  /** Drafts stay in the file but are not published (no page, list entry or sitemap URL). */
  draft?: boolean
}

export type BlogPost = Omit<BlogPostSource, 'draft'> & { readingTime: string }

const WORDS_PER_MINUTE = 230

function readingTime(body: string[]): string {
  const words = body.join(' ').split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`
}

export const NOTES_PAGE = {
  title: 'Writing, when it’s worth writing.',
  intro:
    'Short pieces on the things I keep re-explaining to teams: architecture decisions, performance trade-offs and lessons from a codebase that got big.',
} as const

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

const ALL_POSTS: BlogPostSource[] = [
  {
    slug: 'travel-insurance-in-three-months',
    title: 'Shipping a new insurance line in three months',
    summary:
      'A new product line launched end to end by a team of three, because the platform underneath it was built from modules rather than one-off screens.',
    date: '2026-12-02',
    tags: ['Frontend Architecture', 'Product Delivery', 'Team Development'],
    draft: true,
    body: [
      'Early at FynTune I led a team of three to ship Travel Insurance, a new insurance line, end to end in three months. People tend to hear that number and assume the story is about speed. I think it is mostly a story about what had been built before the project started, and about a handful of decisions that kept the project from fighting the platform.',
      'By then the platform already had 80+ business modules: claims, policy administration, enrollment, wellness and hospital discovery. None of those were written for travel. But a travel policy still needs someone to buy it, see it, change it and claim against it. Most of the work was recognizing which existing modules already answered those needs, and which parts of the product were genuinely new.',
      'That sorting exercise is where I would start on any new line again. I try to split a new product into three buckets. The first is what the platform already does and should simply be configured for. The second is what the platform almost does, where a small, general change to a shared module serves this product and the next one. The third is what is truly specific to the new line, which should be built, but kept in its own feature module so it does not leak into the others.',
      'The middle bucket is the dangerous one. It is tempting to fork a shared component for the new product because it is faster this week. The cost arrives later, when two copies drift and every fix has to be made twice. With a team of three and a fixed deadline, the discipline of changing the shared module properly felt slower in the moment and was clearly cheaper by the end of the project.',
      'A small team also changes how work should be divided. With three engineers, the main risk is not capacity. It is three people each making slightly different decisions about the same problem. So we agreed on structure early: where the new feature code lived, how it talked to the API layer, which shared components it would use, and what the review bar was. Agreeing on these took a few conversations and saved many arguments in review.',
      'I also tried to keep the scope honest. A three-month window forces trade-offs, and the useful question was never what we could squeeze in. It was what a customer must be able to do on day one for the product to be real. Anything that did not serve that went on a visible list for later, instead of quietly growing the first release. A launch that is complete in a narrow sense beats one that is wide and fragile.',
      'The frontend does not ship alone, so a good part of delivery was coordination. Insurance flows depend on backend rules, partner integrations and product decisions that were still moving. I found it worked best to settle the contract between the client and the API early, even before every rule was final, so that screens could be built against a stable shape while the details behind it kept changing.',
      'The other thing that made three months realistic was that the quality checks were already part of how we worked. Typed code, code review and a production build before anything merged meant we were not discovering basic problems at the end. Time pressure makes it tempting to skip exactly those steps, and skipping them usually turns a three-month project into a five-month one.',
      'Looking back, the project proved something about the platform more than about the team. If a new line can be assembled mostly from reusable modules, then the earlier investment in building those modules properly is real and measurable. The same idea later shaped how I think about configuration over customization, and about keeping broker and insurer concerns separated: the platform should make the next product cheaper than the last one.',
      'If I were advising a team about to attempt something similar, I would say three things. Do the bucket exercise before writing code. Change shared modules properly rather than forking them. And agree on structure up front, because a small team moves fastest when it is not renegotiating the basics. Speed in a project like this is a side effect of having decided things early, not a result of working harder at the end.',
      'One practical habit that helped was building vertical slices instead of layers. Rather than finishing every screen\'s markup first and wiring data later, we took one real journey, such as getting from a quote to a purchased policy, and made it work from the interface down to the API call. A working slice exposes the awkward parts of a contract in days instead of weeks, and it gives the rest of the team something concrete to review and extend.',
      'It also gave product stakeholders something real to react to. Feedback on a running flow is sharper than feedback on a design file, and it arrives while changes are still cheap. I would rather show a plain but working journey early than a polished one late, because the first teaches you what the product actually needs and the second mostly confirms what you already assumed.',
      'The people side deserves a mention too. A team of three on a tight deadline can burn out or fracture if expectations are vague. Being clear about who owned which part, how decisions got made and when to ask for help kept the work calm. Calm teams make fewer expensive mistakes, and that matters more than any individual shortcut we found.',
      'Documentation was the last habit worth keeping under pressure. Short notes on why a screen was structured a certain way, or why a rule lived on the backend rather than in the client, cost minutes to write and spared the next engineer an afternoon of guessing. A new product line becomes part of the platform the day it launches, and the people maintaining it later deserve to understand the choices behind it.',
      'The part I am most careful about when I tell this story is not to overclaim. Three months was possible because of the foundation, the scope discipline and a team that communicated well. It was not a trick that applies to every project, and it is not a reason to compress timelines elsewhere. It is a reasonable example of what becomes possible when architecture is treated as something that pays off later.',
    ],
  },
  {
    slug: 'founding-frontend-engineer-one-of-three',
    title: 'What being one of three engineers teaches you about frontend architecture',
    summary:
      'When the whole engineering team fits around one table, the decisions you make in the first months become the platform\'s shape for years. Notes on what held up and what I would watch for.',
    date: '2026-11-26',
    tags: ['Frontend Architecture', 'Engineering Leadership', 'Career'],
    draft: true,
    body: [
      'I joined FynTune in 2020 as a founding frontend engineer, one of three engineers building a digital insurance and employee benefits platform from the ground up. The team later grew to four, then six, and now I lead nine React engineers. Looking back across that range, the decisions that mattered most were made when there were three of us, and I did not always know at the time which ones they were.',
      'The first thing a small team teaches you is that there is no one else to blame for structure. Whatever folder layout, naming convention or data-fetching pattern you pick on week two will still be there in year six, copied by every engineer who joins later. People imitate what they see, so early code is effectively documentation for everyone who follows.',
      'That pushed me to care about small things earlier than I would otherwise have. How a feature module is organized, how a route is declared, how a component receives its data: each one is trivial in isolation, and each one multiplies. When the platform eventually reached hundreds of routes and 300+ modules, the consistent patterns were what made it navigable, and the inconsistent ones were what cost the most to untangle.',
      'In the first stretch we delivered 80+ business modules covering claims, policy administration, enrollment, wellness and hospital discovery. Delivering that much with three people only works if modules share a vocabulary. So alongside features, we were building the primitives (shared components, an API layer, a consistent approach to forms and tables) that let a new workflow be assembled rather than written from scratch.',
      'A small team also forces honesty about trade-offs. You cannot build everything well, so you have to choose where quality matters most. My rule of thumb became to invest in the parts that many features depend on, and to stay deliberately simple in the parts that only one feature touches. A rough screen can be rewritten in an afternoon. A rough shared primitive gets copied into fifty places first.',
      'There were mistakes in the other direction too. It is easy to build an abstraction before there are enough examples to know its shape, and a wrong abstraction is more expensive than duplication. I try to wait for the same need to appear a few times before pulling it into a shared module. Reuse has to be earned, and a team that is moving quickly will earn it faster than it can predict it.',
      'Another thing that does not scale automatically is knowledge. With three engineers, everyone knows most of the system and decisions travel by conversation. At nine, that stops working: the reasons behind a decision are in someone\'s head, and a new engineer has no way to find them. Part of leading a larger team has been moving that knowledge into places that last, such as conventions, code review comments, written technical decisions and examples in the codebase itself.',
      'The same applies to review. In a team of three, reviews are quick and informal and mostly catch mistakes. In a team of nine, review is also how standards get taught. I try to spend review time on design, edge cases and maintainability rather than formatting, because those are the things a new engineer cannot pick up by reading a linter\'s output.',
      'What carried over unchanged from the early days is the habit of staying close to the code. I still think technical leads make better decisions when they have recently felt the cost of their own architecture. It is easy to approve a pattern that looks tidy in a diagram and then discover, by writing a feature with it, that it is awkward in daily use.',
      'If I could give my earlier self one piece of advice, it would be to write down the why. We made good decisions in those first months, but many of them lived only in our heads, and a few had to be reconstructed years later from the code. A short note on what we chose, what we rejected and what would make us change our minds is cheap at the time and very valuable later.',
      'Hiring changed my view of all of this. When the team was small, everyone shared the same context by default, so I rarely noticed how much of the system\'s logic was implicit. Interviewing and onboarding new engineers made the implicit parts visible, because every question a new person asks is a sign that something was never written down. I started treating those questions as a to-do list for documentation and conventions.',
      'Growth also changes what mentorship means. Early on it was mostly pairing on a tricky problem. With a bigger team, it is more about helping engineers build judgment: how to weigh a quick fix against a clean one, when to bring a decision to the group, and how to explain a trade-off to someone outside engineering. Those skills transfer across any codebase, which makes them the part of the job I find most worthwhile.',
      'Finally, working closely with product leaders and enterprise clients taught me that architecture has to be explainable. If I cannot describe why a boundary exists in terms of what it lets the business do, such as onboarding a client without forking the code, then the boundary is probably in the wrong place. The best technical decisions I have seen were easy to justify in plain language.',
      'One more thing the early days taught me is to be comfortable changing my mind. Some patterns I chose in 2020 did not survive contact with a larger platform, and the right response was to replace them in stages rather than defend them. Architecture that cannot be revised is a liability, so I try to make decisions in a way that leaves room to move, and to treat a migration as normal work rather than an admission of failure.',
      'The broader lesson I take from this period is that architecture is not a phase that happens before the product exists. It is the accumulated effect of small, repeated choices made under time pressure by people who will not always be in the room. The more deliberately those choices are made, and the more clearly they are recorded, the better the platform can grow without any one person having to hold it all in their head.',
    ],
  },
  {
    slug: 'keeping-delivery-fast-as-modules-multiply',
    title: 'Keeping delivery fast as the module count grows from 80 to 300',
    summary:
      'Growth in modules, routes and engineers makes every change a little slower unless you spend effort on it deliberately. What I have found worth investing in, and what to measure.',
    date: '2026-11-20',
    tags: ['Frontend Architecture', 'Maintainability', 'Build Performance'],
    draft: true,
    body: [
      'A frontend that starts with a few dozen screens feels fast to change. Years later, the platform I work on has 300+ business modules and 500+ routes serving 12 insurance organizations, and the same kind of change is harder in ways that are easy to underestimate. Nothing is broken. Every individual step is just a little slower than it used to be.',
      'That slow drift is the real enemy of a growing codebase. It rarely shows up as an incident. It shows up as builds that take longer, as reviews that need more context, as engineers hesitating before touching a file they do not recognize. Because nothing is on fire, it never gets scheduled, which is exactly why it needs deliberate attention.',
      'The first place I look is the feedback loop. How long does it take between making a change and knowing whether it worked? If that loop is slow, everything built on top of it is slow too. That is part of why moving from Create React App to Vite mattered, and why a later upgrade from Vite 6 to 8 was worth doing. After cleaning up, production builds take roughly ten seconds and initial build output dropped from 16MB to 6MB.',
      'The second place is code that no one needs. Dead files and duplicated logic cost something on every change, because every reader has to rule them out. A repo-wide audit with jscpd, unimported and knip removed about 513 files and 83.6k lines. The audit tools only produce candidates, and a person still has to decide what is safe, but the effect on day-to-day work was larger than the line count suggests.',
      'The third place is how work is loaded at runtime. With hundreds of routes, shipping everything up front is not an option. Organizing routes around feature ownership, and loading them on demand with code splitting, lazy loading and React Suspense, keeps first paint small even as the application grows. The important part is that it is a property of the structure, so a new feature gets it by following the pattern rather than by someone remembering to optimize it.',
      'The fourth is dependencies. Staying on old versions of React, routers or form libraries feels safe until the day an upgrade becomes unavoidable and has to be done all at once. Staging upgrades (React 16 to 18, then router modernization, then form library changes behind an internal adapter) kept each step small enough to ship without freezing product work. A migration that can be released in pieces is a migration that actually finishes.',
      'The fifth is people. As the team grew from three engineers to nine, the cost of unclear conventions grew with it. Delivery slows when engineers have to guess how something is usually done. Shared modules, a design system and documented decisions let a new engineer assemble a workflow from existing parts, and let a reviewer judge a change against a known standard instead of personal taste.',
      'There is a temptation to turn all of this into a big initiative, with a name and a deadline. In my experience it works better as steady background work, a standing share of every cycle spent on the codebase itself. Big cleanups are expensive to start and easy to postpone, while small recurring ones stay cheap and rarely need a justification.',
      'It also helps to choose a few signals and actually look at them. Build time, bundle size, the number of places a typical change touches, and how long a new engineer takes to ship a first feature are all imperfect, but they are better than a general feeling that things are getting heavier. I would rather track four rough numbers than debate impressions.',
      'The trade-off to keep in mind is that investing in speed of change competes with shipping features, and the pressure is almost always to ship. I have found the argument lands best when framed in product terms. A codebase that is cheaper to change is a codebase that can respond to a client request or a new product line faster, and that is the part a business actually feels.',
      'A useful test for any shared piece of the platform is whether it makes the second use cheaper than the first. A design system, a form adapter or a permission layer should each pay for themselves quickly by being reused across many modules. If a shared abstraction is only used once or twice, it is probably adding weight rather than removing it, and it is worth asking whether it should be simplified or folded back in.',
      'Code review is another lever that is easy to overlook. In a larger team, review is where standards are enforced and taught at the same time. Reviews that look at design and maintainability, rather than only style, keep the structure healthy without needing a separate policing effort. Automated checks in CI, typechecking and tests on the critical workflows handle the mechanical part so people can spend attention where it counts.',
      'It is also worth being honest about what not to optimize. Not every slow thing deserves attention, and some complexity is simply the cost of a platform that supports many clients and many rules. The skill is in telling apart the cost that comes from real business variety, which should be kept and contained, from the cost that comes from accident and neglect, which should be removed.',
      'Finally, none of this is a one-time fix. The codebase will keep changing, clients will keep asking for new things, and the pressure to ship will not go away. The practical answer is to build the habit rather than the project: a standing share of each cycle for the health of the structure, a few numbers worth watching and a team that treats a slow build or a confusing module as a bug worth filing instead of a fact of life.',
      'If there is a single idea underneath all of this, it is that scale is a cost you pay on every change unless you work to keep it flat. Modules, routes and engineers will keep growing, and that is fine. The goal is for the thousandth change to feel about as manageable as the hundredth, and that is something you only get by treating the structure of the codebase as part of the product.',
    ],
  },
  {
    slug: 'deleting-513-files-safely',
    title: 'Deleting 513 files: what a dead-code audit actually teaches you',
    summary:
      'A repo-wide cleanup with jscpd, unimported and knip removed 83.6k lines from a six-year-old platform. The tools produced candidates; judgment decided what was safe to delete.',
    date: '2026-11-12',
    tags: ['Code Quality', 'Tooling', 'Build Performance'],
    body: [
      'On a platform that has been shipping for six years, unused code does not announce itself. It accumulates quietly: an export nobody imports, a helper left behind by a refactor, a component superseded by a newer one, a dependency added for a feature that later changed shape. None of it breaks the build, which is precisely why it stays.',
      'I ran a cleanup pass on the FynTune platform with three tools that answer three different questions. jscpd looks for duplication, the same logic written more than once. unimported looks for files nothing reaches. knip looks for exports, files and dependencies that exist but are never used. Together they turn "the codebase feels heavy" into a list of specific candidates.',
      'The important word is candidates. Static analysis reads syntax, not intent. A file with no importers may still be reached through a dynamic import, a route registry, or a string that resolves at runtime. An export may exist only for a tenant-specific entry point or a permission map. A dependency may be required by a tool rather than by application code.',
      'So the output has to be read, not applied. I grouped findings by confidence: clearly dead, deleted immediately; probably dead, verified against routes and dynamic imports and then deleted; and unclear, kept and documented. Anything touching notification flows, permission rendering or tenant configuration got checked by hand, because that is where a false positive becomes a production incident instead of a smaller diff.',
      'The safety net was deliberately boring: typecheck, a production build, and a walk through the main user journeys after each batch. Small batches mattered more than any single check, because a failure points to a cause when thirty files changed rather than five hundred.',
      'The result was roughly 513 files and 83.6k lines removed. The number is satisfying, but the more useful change is what the repository looks like afterwards: fewer places a reader has to rule out, fewer near-duplicate implementations of the same rule, and less code for reviewers to hold in their heads.',
      'The cleanup also made the next round of modernization tractable. The form layer moved from React Hook Form v5 to v7 behind an internal adapter, so hundreds of forms upgraded through one seam instead of a rewrite of every call site. With the dead code gone, upgrading Vite from 6 to 8 brought production builds to roughly ten seconds while initial build output fell from 16MB to 6MB.',
      'What I would do differently is schedule it. A cleanup that runs as an occasional heroic sprint is expensive and easy to postpone; one that runs as a recurring piece of engineering work stays cheap. Dead code is not a cosmetic problem. It is a standing cost on every change, and it is worth paying down deliberately.',
    ],
  },
  {
    slug: 'migrating-react-hook-form-behind-a-wrapper',
    title: 'Migrating React Hook Form without rewriting every form',
    summary:
      'Hundreds of forms shared one form layer. Upgrading from v5 to v7 behind an adapter meant the API change landed in a single place instead of at every call site.',
    date: '2026-10-18',
    tags: ['React', 'React Hook Form', 'Migration'],
    body: [
      'Library upgrades are usually described as version bumps. In a large application they are closer to contract changes: the APIs your components depend on may stay conceptually the same while behaving differently at the edges.',
      'React Hook Form v5 to v7 is a good example. Registration, controller usage, resolver wiring and error handling all shift enough that a per-file migration becomes a long, repetitive diff with many small opportunities to get something subtly wrong.',
      'The application had hundreds of forms, many written in the same internal style. So instead of upgrading call sites, I upgraded the seam between them: an internal form wrapper that exposes the API our components already use and translates it to the library underneath.',
      'That wrapper did two jobs. It kept the migration to one file of translation logic, and it gave the forms a stable contract that no longer depended on which version of the library was installed. Call sites stayed untouched, and the upgrade could ship incrementally, screen by screen where needed.',
      'The trade-off is real. A wrapper is another layer to understand, it can hide library behavior that some forms legitimately need, and it has to be maintained. It earns its place when many call sites share one pattern; it is overkill for a handful of forms where a direct upgrade is clearer.',
      'The wrapper should also be treated as temporary scaffolding, with an exit path. As forms are revisited, they can adopt the v7 API directly, and the adapter shrinks until it can be deleted. An adapter with no removal plan quietly becomes permanent architecture.',
      'The lesson generalizes beyond one library. When an upgrade would otherwise touch hundreds of files with the same mechanical change, the interesting question is not how to do it faster, but where the change can be absorbed once.',
    ],
  },
  {
    slug: 'leading-a-team-of-nine',
    title: 'What leading a frontend team actually changes',
    summary:
      'Moving from individual contribution to technical leadership means making decisions explicit, reducing ambiguity, and helping engineers deliver independently without becoming a bottleneck.',
    date: '2026-10-01',
    tags: ['Engineering Leadership', 'Architecture', 'Team Development'],
    body: [
      'Early in my career, being a strong engineer meant being able to solve difficult problems myself. As my responsibilities grew, I realized that individual problem-solving was only one part of the job. The bigger challenge was helping multiple engineers solve problems consistently across a shared codebase.',
      'In a frontend application with hundreds of routes and feature modules, small inconsistencies compound quickly. Different developers can solve the same problem in different ways, creating duplicated logic, inconsistent patterns, and unnecessary maintenance costs.',
      'This is where architecture and communication intersect. Clear module boundaries, shared conventions, meaningful code reviews, and documented technical decisions give engineers a common understanding of how the system should evolve.',
      'Code reviews become more valuable when they examine design decisions, maintainability, and edge cases rather than formatting alone. Discussing the design before implementation can also prevent expensive changes later.',
      'Technical leadership does not mean making every decision yourself. It means creating an environment where engineers understand the constraints, can make informed decisions, and know when a decision needs broader discussion.',
      'I still believe hands-on engineering matters for technical leads. Staying close to the code helps identify architectural problems early and keeps technical decisions grounded in implementation reality.',
      'My biggest takeaway is that a team becomes more effective when knowledge is shared through systems, conventions, and communication instead of remaining concentrated in a few individuals.',
    ],
  },
  {
    slug: 'where-complexity-lives',
    title: 'Frontend architecture is a decision about where complexity lives',
    summary:
      'You cannot eliminate complexity from a growing application. You can decide whether it spreads across components or stays contained behind explicit boundaries.',
    date: '2026-08-14',
    tags: ['Frontend Architecture', 'React', 'Maintainability'],
    body: [
      'Every frontend application starts with a relatively simple structure. As features, business rules, user roles, and client requirements accumulate, that simplicity disappears. The important architectural decision is where the resulting complexity should live.',
      'Consider a business rule that affects multiple screens. If every component implements its own interpretation, changing the rule requires finding and updating multiple locations. Over time, those implementations drift apart and become difficult to reason about.',
      'A better approach is to identify the responsibility that owns the rule and establish a clear contract around it. Components should consume the resulting behavior rather than repeatedly reconstructing the same business logic.',
      'This principle becomes particularly important in enterprise applications with hundreds of routes and feature modules. A small amount of duplicated logic can turn into a maintenance problem when repeated across the application.',
      'I evaluate architecture by asking how far a change has to travel. Can a new requirement be implemented within one module? Does a shared change affect unrelated workflows? Are dependencies explicit, or does every feature know too much about the others?',
      'Good abstractions are not necessarily complicated. Often, the most valuable improvement is a clear boundary, a consistent interface, or a decision that prevents business rules from leaking into unrelated components.',
      'The goal is not to create the most sophisticated architecture. It is to make the next change easier to understand, implement, review, and maintain.',
    ],
  },
  {
    slug: 'separating-broker-and-insurer-surfaces',
    title: 'When one application becomes two: separating broker and insurer experiences',
    summary:
      'Supporting different user groups in one frontend raises an important architectural question: which capabilities should be shared, and which deserve independent ownership?',
    date: '2026-07-10',
    tags: ['Architecture', 'Multi-Tenant', 'Application Design'],
    body: [
      'Enterprise applications often begin with a shared interface for multiple user groups. As the product evolves, those groups develop different workflows, permissions, responsibilities, and release requirements.',
      'The challenge is that the application can remain technically unified while becoming increasingly difficult to maintain. A change for one user group may introduce complexity into another part of the product, even when the two workflows have little in common.',
      'The first step is understanding the domain boundary. Which components represent genuinely shared capabilities? Which workflows belong exclusively to one user group? Which dependencies are shared only because the code happens to live in the same repository?',
      'Separating application surfaces can improve ownership and make independent development easier, but a repository split is not a substitute for architectural design. Moving tightly coupled code into two repositories simply creates two places where the same coupling must be managed.',
      'Shared capabilities need explicit contracts. If multiple applications depend on the same components or utilities, those dependencies should have clear ownership, compatibility expectations, and a sustainable way to evolve.',
      'There are trade-offs, too. Independent applications introduce additional build and release workflows, dependency management, and coordination around shared changes.',
      'The lesson is to establish the boundary before choosing the tooling. Repository structure should reflect the product architecture rather than dictate it.',
    ],
  },
  {
    slug: 'splitting-hundreds-of-routes',
    draft: true,
    title: 'Splitting hundreds of React routes without breaking navigation',
    summary:
      'Route-level code splitting is more than a build optimization. It requires understanding feature boundaries, loading behavior, and how users move through the application.',
    date: '2026-06-02',
    tags: ['React', 'Performance', 'Routing'],
    body: [
      'As a React application grows to hundreds of routes, loading every feature eagerly becomes increasingly difficult to justify. Most users do not need every part of the application during their initial visit.',
      'The obvious solution is lazy loading, but applying it indiscriminately can create a different set of problems. Poorly chosen boundaries can introduce loading waterfalls, duplicate dependencies, and inconsistent navigation experiences.',
      'I prefer thinking about route splitting in terms of feature ownership. Related screens should be organized around meaningful product capabilities, with their routes and feature-specific dependencies loaded when required.',
      'The application shell, essential shared components, and common infrastructure deserve different treatment because many screens depend on them. Loading these dependencies inefficiently can affect the entire application.',
      'Loading states are part of the design. A user navigating between related screens should not encounter unnecessary delays or disruptive flashes simply because code has been split into separate chunks.',
      'React lazy loading and Suspense can help structure these boundaries, but they do not replace thoughtful decisions about where the boundaries belong.',
      'The right objective is not the smallest possible initial bundle at any cost. It is a balance between initial loading, navigation responsiveness, shared dependencies, and maintainability.',
      'Measure the application before and after changes. Without real measurements, a code-splitting strategy is an architectural hypothesis rather than demonstrated performance improvement.',
    ],
  },
  {
    slug: 'react-16-to-18-migration',
    draft: true,
    title: 'Modernizing React in a production application that cannot stop shipping',
    summary:
      'Framework modernization is a sequencing problem as much as a technical one. The challenge is improving the foundation without unnecessarily disrupting ongoing product development.',
    date: '2026-05-12',
    tags: ['React', 'Migration', 'Engineering Practices'],
    body: [
      'Upgrading a production application is different from starting a new project with the latest framework. Existing dependencies, application behavior, and business workflows all create constraints that must be understood before changes begin.',
      'A migration plan should start with an assessment of the current application. Which dependencies constrain the upgrade? Which APIs or patterns require attention? Which parts of the product are most sensitive to behavioral changes?',
      'Breaking the work into manageable stages makes it easier to identify the source of problems and validate progress. Dependency compatibility, framework changes, routing updates, and cleanup should not become one enormous change that is difficult to review.',
      'The most challenging problems are not always in frequently used components. Legacy dependencies and less frequently visited workflows can hide assumptions that become visible only after an upgrade.',
      'Testing matters because a successful build does not prove that an application behaves correctly. Critical workflows, navigation, forms, permissions, and integrations need appropriate validation.',
      'Migration work also competes with feature development. A practical plan should make progress without unnecessarily freezing the product roadmap.',
      'The goal is not merely to install a newer version. It is to leave the application in a state that is easier to maintain and better positioned for future improvements.',
    ],
  },
  {
    slug: 'configuration-over-customization',
    title: 'Configuration over customization: scaling enterprise features without forking',
    summary:
      'When a client requests a variation, the important question is whether the product needs a new capability or simply another configuration of an existing one.',
    date: '2026-05-01',
    tags: ['Multi-Tenant', 'Architecture', 'Scalability'],
    body: [
      'Enterprise products rarely serve customers with identical requirements. Different organizations may need different workflows, products, permissions, or combinations of available features.',
      'The quickest response is often a client-specific conditional. One conditional becomes several, and eventually the same business decision appears in multiple components and modules.',
      'This creates hidden coupling. A change intended for one organization may affect another, and developers must understand an increasing number of exceptions before making even a small modification.',
      'Configuration offers a different approach. Instead of implementing a separate version of an existing capability for every client, identify the dimensions that legitimately vary and model them explicitly.',
      'For example, if two organizations use the same workflow but have different feature availability, configuration can determine which capabilities are enabled without duplicating the workflow itself.',
      'This approach requires discipline. Configuration should have a clear schema, defined defaults, predictable behavior, and validation. An unrestricted configuration system can become just as difficult to maintain as scattered conditionals.',
      'Not every requirement belongs in configuration. A genuinely different business capability may require a new implementation or a more substantial architectural decision.',
      'The question I find useful is simple: is this a new capability, or another supported variation of an existing capability? Answering that question early can prevent unnecessary complexity as the product grows.',
    ],
  },
  {
    slug: 'one-frontend-twelve-tenants',
    title: 'One frontend, twelve tenants: what multi-tenancy actually costs',
    summary:
      'A shared frontend reduces duplication, but supporting multiple organizations introduces constraints that must be managed deliberately throughout the application.',
    date: '2026-04-19',
    tags: ['Multi-Tenant', 'Frontend Architecture', 'Enterprise'],
    body: [
      'Multi-tenancy offers an attractive proposition: one product, one shared codebase, and the ability to serve multiple organizations without maintaining a separate application for each.',
      'The difficulty begins when organizations need different products, permissions, branding, workflows, or feature combinations. Each requirement creates a decision about what should be shared and what should vary.',
      'Without clear boundaries, tenant-specific behavior spreads throughout the component tree. Components begin checking organization identifiers, navigation implements its own exceptions, and business rules become difficult to change safely.',
      'A more structured approach resolves tenant context at an appropriate application boundary. Downstream modules then consume well-defined configuration and permission information rather than independently reconstructing tenant identity.',
      'This does not eliminate complexity. It makes the dimensions of variation explicit and creates a more predictable way to manage them.',
      'Testing also becomes more important. A change that works for one tenant does not automatically work for all others. Validation should account for meaningful combinations of configuration, permissions, and workflows.',
      'The real cost of multi-tenancy is ongoing architectural discipline. Every new requirement is an opportunity either to strengthen the shared model or to introduce another exception.',
      'A shared codebase is valuable when it makes the product easier to evolve. The objective is not simply to keep everything together, but to keep the relationships understandable.',
    ],
  },
  {
    slug: 'shipping-react-native-applications',
    draft: true,
    title: 'Shipping React Native applications with a frontend engineering mindset',
    summary:
      'React Native allows web engineers to apply familiar component-based concepts to mobile development, but successful delivery still requires understanding platform-specific constraints.',
    date: '2026-03-08',
    tags: ['React Native', 'Mobile', 'Cross-Platform'],
    body: [
      'React Native provides a familiar starting point for engineers who already work with React. Components, state management, API integration, and reusable UI concepts can carry over from web development.',
      'That familiarity is useful, but mobile development is not simply web development with a different rendering target. Navigation, application lifecycle, device behavior, permissions, and release processes introduce their own constraints.',
      'The first challenge is recognizing which parts of the product can share concepts and which require platform-specific implementation. A shared mental model is valuable; assuming identical behavior is not.',
      'Performance also needs to be considered in the context of the device. Interactions, rendering, lists, navigation, and network conditions can produce different experiences from those seen in a desktop browser.',
      'Mobile releases require deliberate preparation. Testing across relevant devices, validating application configuration, and understanding the distribution process are important parts of delivering a reliable product.',
      'React Native can help teams extend their capabilities across web and mobile without abandoning their existing engineering knowledge. That benefit is strongest when teams respect the differences between the platforms.',
      'The broader lesson is that reusable engineering principles travel well, but production quality still depends on understanding the environment in which the software runs.',
    ],
  },
  {
    slug: 'cra-to-vite-migration',
    draft: true,
    title: 'Moving from Create React App to Vite: modernization beyond tooling',
    summary:
      'Changing build tools affects the development workflow, dependency compatibility, and production delivery. A migration should improve the engineering foundation without creating unnecessary risk.',
    date: '2026-02-16',
    tags: ['Vite', 'React', 'Build Tooling'],
    body: [
      'Build tooling becomes part of the daily experience of every frontend engineer. It affects how quickly developers receive feedback, how dependencies are processed, and how the application is prepared for production.',
      'Migrating an established React application from Create React App to Vite is not simply a matter of replacing one package with another. Existing scripts, environment variables, asset handling, dependencies, and assumptions about the build process all need attention.',
      'The first step is understanding how the current application actually works. A migration plan based only on a fresh-project configuration can overlook behavior that has accumulated over years of development.',
      'Dependency compatibility is an important part of the process. Packages that work under one build setup may require configuration changes or replacement under another.',
      'The migration should also preserve the workflows developers rely on. Development commands, environment-specific configuration, asset paths, and production output need to be validated rather than assumed to work identically.',
      'For a large application, the most useful validation focuses on critical user journeys as well as whether the application compiles successfully.',
      'Modernization is valuable when it improves the foundation without transferring hidden complexity into the next tool. Measure development and build performance before claiming a measurable improvement.',
    ],
  },
  {
    slug: 'permission-driven-interfaces',
    title: 'Designing permission-driven interfaces in enterprise React applications',
    summary:
      'Role-dependent interfaces become difficult to maintain when access rules are scattered across routes, navigation, and individual components.',
    date: '2026-01-20',
    tags: ['React', 'Authorization', 'Enterprise Architecture'],
    body: [
      'Enterprise applications often serve users with different responsibilities. Brokers, administrators, employees, and other roles may have access to different workflows and capabilities.',
      'The challenge is not only deciding which screens a user can see. The application must present consistent navigation, controls, and feature availability without duplicating access decisions across unrelated components.',
      'When every component implements its own interpretation of permissions, inconsistencies become difficult to avoid. A permission change may require edits in multiple places, and one forgotten condition can expose an inappropriate interface.',
      'A more maintainable approach establishes clear contracts for permission data and uses shared application patterns to determine which navigation items and capabilities are presented.',
      'Route access, feature visibility, and action availability should be considered together, while still reflecting their distinct responsibilities.',
      'It is also important to distinguish user-interface behavior from actual authorization. Hiding a button or restricting a route in the browser does not protect the underlying operation. The backend must enforce access to protected data and actions.',
      'Testing should cover representative roles and permission combinations, including cases where a user lacks access to a feature or action.',
      'The objective is predictable behavior: developers should know where access decisions come from, and users should encounter a consistent interface that reflects their actual permissions.',
    ],
  },
  {
    slug: 'building-reusable-feature-modules',
    draft: true,
    title: 'Building reusable feature modules in a growing React application',
    summary:
      'Reusable architecture is not about extracting every component. It is about identifying stable responsibilities and defining boundaries that make features easier to evolve.',
    date: '2025-12-12',
    tags: ['React', 'Modular Architecture', 'Maintainability'],
    body: [
      'As a frontend application grows, the number of components and modules increases. The temptation is to extract every repeated pattern into a shared abstraction, but reuse by itself is not a sufficient architectural goal.',
      'Two screens can look similar while representing different business responsibilities. Forcing them into a single abstraction can introduce configuration options and conditional behavior that make the shared component harder to understand than the original implementations.',
      'A useful module has a clear purpose, an understandable interface, and dependencies that reflect its responsibility. Its consumers should not need to understand every internal implementation detail.',
      'Shared components are most valuable when their behavior is stable and their responsibilities are genuinely common. Feature-specific behavior should remain within the feature unless there is a strong reason to generalize it.',
      'Ownership matters as much as folder structure. Developers need to know where a behavior belongs, which module should change, and which other areas may be affected.',
      'In a large React application, these boundaries also influence routing, lazy loading, testing, and code review. A well-defined feature boundary can support several engineering practices at once.',
      'The best abstraction is not the one that eliminates the most lines of code. It is the one that makes future changes easier without introducing unnecessary coupling.',
    ],
  },
  {
    slug: 'frontend-engineering-beyond-components',
    draft: true,
    title: 'Frontend engineering is more than building components',
    summary:
      'The difficult part of enterprise frontend development is often not rendering a screen, but coordinating business rules, data, permissions, architecture, and change.',
    date: '2025-11-05',
    tags: ['Frontend Engineering', 'React', 'Career Growth'],
    body: [
      'When people think about frontend development, they often picture components, styling, and interactions. Those are essential, but they represent only one part of building a production application.',
      'Enterprise products introduce additional responsibilities: business workflows, permissions, API contracts, tenant-specific configuration, routing, error handling, and the need to preserve existing behavior while new features are introduced.',
      'A component can be perfectly implemented in isolation and still create problems if it duplicates business logic, depends on the wrong module, or introduces unnecessary work into the initial application load.',
      'This is why understanding the system around a component matters. Where does its data come from? Which layer owns the business rule? What happens when the user lacks permission? Which other features depend on the same behavior?',
      'As applications grow, maintainability becomes a product concern. Engineers need to consider not only how quickly a feature can be built today, but how safely it can be modified months later by someone else.',
      'This perspective changes how I approach frontend work. Implementation is important, but so are architecture, clear contracts, performance, testing, and the experience of the developers who will maintain the result.',
      'The strongest frontend engineering combines detailed implementation skills with an understanding of the larger system those implementations become part of.',
    ],
  },
]

/** Published posts, newest first. */
export const POSTS: BlogPost[] = ALL_POSTS.filter((post) => !post.draft).map(
  ({ draft: _draft, ...post }) => ({ ...post, readingTime: readingTime(post.body) }),
)

/* ------------------------------------------------------------------ */
/* GitHub activity                                                     */
/* ------------------------------------------------------------------ */

export const GITHUB_SECTION = {
  label: 'Open source activity',
  title: 'The work shows up daily.',
  intro:
    'A live look at public GitHub activity since 2019: the side projects, experiments and small fixes that keep the tools sharp.',
} as const

export const GITHUB_ACTIVITY = {
  username: 'SalmanAhmd',
  profileUrl: 'https://github.com/SalmanAhmd',
  apiUrl: 'https://github-contributions-api.jogruber.de/v4/SalmanAhmd?y=all',
  fallbackImage: 'contributions.png',
  snapshotFile: 'github-snapshot.json',
  cacheKey: 'github-activity:SalmanAhmd:v1',
  cacheTtlMs: 12 * 60 * 60 * 1000,
  requestTimeoutMs: 8000,
  readoutDefault: 'Hover or tap a square to see the day.',
  fallbackNote: 'Live feed unavailable, showing the static snapshot.',
  snapshotNote: 'Live feed unavailable, showing the last saved snapshot',
  fallbackTotals: githubTotals as Record<string, number>,
} as const
