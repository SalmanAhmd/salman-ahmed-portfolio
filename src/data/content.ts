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

/** Primary nav, in page order. */
export const NAV_LINKS = [
  { id: 'case-study', label: 'Case study' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'notes', label: 'Notes' },
] as const satisfies readonly { id: string; label: string }[]

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const HERO = {
  /** Rendered one per line; the last line ends with the italic emphasis word. */
  headlineLines: ['9M+ users.', '12 organizations.', 'One shared'],
  emphasis: 'core',
  intro:
    'a hands-on frontend engineer in Mumbai, focused on frontend architecture, React, React Native and JavaScript.',
  primaryCta: 'View the case study',
  contactCta: 'Get in touch',
  /** Role, employer and tenure: the facts a hiring visitor looks for first. */
  roleLine: `${PROFILE.role} at FynTune, with ${PROFILE.experience}.`,
} as const

/* ------------------------------------------------------------------ */
/* Section headings                                                    */
/* ------------------------------------------------------------------ */

/** Headline and optional intro for each light Home section. */
export const SECTION_COPY = {
  experience: {
    title: 'Where the depth was built.',
    intro:
      'At FynTune I’ve worked on the same hard problem for years: a benefits platform that keeps growing in tenants, rules and surface area. The work naturally moved from writing features to deciding how features get written.',
  },
  work: {
    title: 'Things I have actually built and shipped.',
    intro:
      'Work that shows how I operate: production mobile applications and personal products I designed and shipped on my own.',
  },
  about: {
    title: 'I enjoy the part of frontend where the problem is',
    emphasis: 'structural',
  },
  engineering: {
    title: 'The instruments, honestly labeled.',
    intro:
      'No bars, no percentages. Just the tools I work with daily, with a note on where each one earns its place.',
  },
  notes: {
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
  title: 'Working on a hard frontend problem?',
  intro:
    'I’m always glad to talk about frontend architecture, large React codebases and multi-tenant products. If that’s what you’re building, I’d like to hear about it.',
  emailCta: 'Email me',
  resumeCta: 'View resume',
  copyEmail: 'Copy address',
  copiedEmail: 'Copied',
  copyFailed: 'Copy failed: select the address',
} as const

/* ------------------------------------------------------------------ */
/* Hero demo                                                           */
/* ------------------------------------------------------------------ */

export type DemoRole = 'employee' | 'hr'

export type DemoClient = {
  id: string
  name: string
  type: 'broker' | 'insurer'
  /** Theme tokens the portal reads. `accent` must keep white text at 4.5:1. */
  theme: { accent: string; radius: number }
  nav: 'top' | 'side'
  products: string[]
  modules: string[]
  can: Record<DemoRole, string[]>
}

/** Working model of config-driven tenancy. The clients are invented and named after their color. */
export const DEMO = {
  caption:
    'A small working model of how the platform thinks. The three clients are invented: every screen comes from the same components, and only the config changes.',
  clientLabel: 'Client',
  roleLabel: 'Signed in as',
  roles: [
    { id: 'employee', label: 'Employee' },
    { id: 'hr', label: 'HR admin' },
  ] satisfies { id: DemoRole; label: string }[],
  /** Labels for the module and permission keys used in the configs below. */
  modules: {
    enrollment: { title: 'Enrollment', note: 'Choose or change cover' },
    claims: { title: 'Claims', note: 'Track every request' },
    wellness: { title: 'Wellness', note: 'Checkups and programs' },
    hospitals: { title: 'Hospitals', note: 'Find a network hospital' },
  } as Record<string, { title: string; note: string }>,
  actions: {
    'claims.file': 'File a claim',
    'card.download': 'Download card',
    'claims.approve': 'Approve claims',
    'members.upload': 'Upload members',
    'reports.export': 'Export report',
  } as Record<string, string>,
  clients: [
    {
      id: 'indigo',
      name: 'Indigo',
      type: 'broker',
      theme: { accent: '#3d44b8', radius: 10 },
      nav: 'top',
      products: ['Health', 'Accident', 'Life'],
      modules: ['enrollment', 'claims', 'wellness', 'hospitals'],
      can: { employee: ['claims.file', 'card.download'], hr: ['claims.approve', 'members.upload'] },
    },
    {
      id: 'coral',
      name: 'Coral',
      type: 'broker',
      theme: { accent: '#b83a26', radius: 2 },
      nav: 'side',
      products: ['Health', 'Travel'],
      modules: ['claims', 'hospitals'],
      can: { employee: ['claims.file'], hr: ['members.upload'] },
    },
    {
      id: 'teal',
      name: 'Teal',
      type: 'insurer',
      theme: { accent: '#0c6a68', radius: 18 },
      nav: 'side',
      products: ['Health', 'Accident', 'Life', 'Travel'],
      modules: ['enrollment', 'claims', 'wellness'],
      can: {
        employee: ['claims.file', 'card.download'],
        hr: ['claims.approve', 'members.upload', 'reports.export'],
      },
    },
  ] satisfies DemoClient[] as DemoClient[],
} as const

/* ------------------------------------------------------------------ */
/* Case study                                                          */
/* ------------------------------------------------------------------ */

export const CASE_STUDY = {
  title: 'Employee Benefit Platform',
  lead: 'Designing and scaling a multi-tenant employee benefits platform at FynTune.',
  intro:
    'One shared React core serving insurance brokers and an insurer, each with their own products, branding, permissions and rules, without a full fork for each one. The scale numbers below are only interesting because of what they force architecturally: every one of them changes how you load, split and structure a frontend.',
  layersCaption: 'The lit parts of the screen are the ones the current layer is responsible for.',
  challengesTitle: 'The engineering challenges, one by one',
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
    label: 'client organizations',
    meaning:
      '11 insurance brokers and 1 insurer, each with different branding, products, permissions and rules, served from shared code instead of twelve forks.',
  },
  {
    value: 300,
    suffix: '+',
    label: 'modules',
    meaning:
      'Feature units with defined entry points and dependencies, so a screen composes modules instead of owning them.',
  },
  {
    value: 550,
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
      'Business workflows live here: enrollment, claims, benefits, admin tooling. Each module exposes a narrow surface and declares its own dependencies, which is what keeps a 550+ route application navigable for the team building it.',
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
      'Requests, normalization, caching boundaries and error handling in one place. Business rules that change frequently stay on the server; the frontend consumes the resolved rule instead of reimplementing it.',
  },
] as const

export const CASE_CHALLENGES = [
  {
    title: 'Multi-tenant frontend architecture',
    body: 'One platform serving twelve organizations and 9M+ users: tenant identity resolved at the shell, expressed through configuration and theming rather than forks.',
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
    title: '550+ routes, loaded on demand',
    body: 'Routes organized around feature ownership, with route-level code splitting, lazy loading and React Suspense keeping first paint small, and render cost reviewed continuously.',
  },
  {
    title: 'Reusable modules & design system',
    body: '300+ modules built from shared primitives so new workflows are assembled, not rebuilt, and visual consistency survives team growth.',
  },
  {
    title: 'Modernization without a freeze',
    body: 'React 16 → 18 → 19, Create React App → Vite, Vite 6 → 8, and React Hook Form v5 → v7 behind an internal adapter, staged so product delivery never stopped.',
  },
  {
    title: 'Dead code and duplication at scale',
    body: 'A repo-wide audit with jscpd, unimported and knip removed ~513 files and 83.6k lines. Combined with the Vite upgrade, initial build output fell from 16MB to 6MB, with builds of roughly 10 seconds.',
  },
  {
    title: 'Technical leadership across nine engineers',
    body: 'Setting architecture and technical design, then protecting them through code review, CI checks and automated tests on critical workflows.',
  },
] as const

/** Production build times, in seconds, in the order they happened. Facts mirror the modernizing-the-build case study. */
export const BUILD_TIMES = {
  caseSlug: 'modernizing-the-build',
  replay: 'Replay at 100× speed',
  steps: [
    { label: 'Create React App', seconds: 840, value: '14 min' },
    { label: 'Vite 6', seconds: 180, value: '3 min' },
    { label: 'Vite 6, before the next upgrade', seconds: 144, value: '2.4 min' },
    { label: 'Vite 8, after the dead-code audit', seconds: 10, value: 'about 10 s' },
  ],
} as const

/** The adapter figure: the form never changes, only the file behind it. Simplified, not production code. */
export const ADAPTER_FIGURE = {
  caseSlug: 'upgrading-forms-behind-an-adapter',
  note: 'Simplified code. Switch versions: only the adapter changes.',
  callSite: {
    file: 'any of the forms',
    source: '<Field\n  name="email"\n  rules={{ required: true }}\n/>',
  },
  adapterFile: 'Field.jsx',
  versions: [
    { id: 'v5', source: '<input\n  name={name}\n  ref={register(rules)}\n/>' },
    { id: 'v7', source: '<input\n  {...register(name, rules)}\n/>' },
  ],
} as const

/** Role progression at FynTune, shown on the Experience card. Facts mirror JOURNEY. */
export const CAREER_LADDER = [
  { year: '2020', role: 'Founding React Developer', note: 'One of three engineers' },
  { year: '2023', role: 'Senior ReactJS Developer', note: 'Promoted' },
  { year: '2026', role: 'Sr. Lead Engineer, Frontend', note: 'Promoted, leads a team of nine' },
] as const

/* ------------------------------------------------------------------ */
/* Journey                                                             */
/* ------------------------------------------------------------------ */

export const JOURNEY = [
  {
    year: '2020',
    title: 'Joined FynTune as Founding React Developer',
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
    year: '',
    title: 'Create React App to Vite',
    note: 'Moved the platform to Vite 6 and cut production builds from 14 minutes to 3.',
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
  'Own frontend architecture, engineering standards and delivery for a multi-tenant InsurTech platform serving 9M+ users across brokers, insurers, employers and employees: 300+ business modules and 550+ routes for 11 insurance brokers and 1 insurer.',
  'Partner with product leaders and enterprise clients (CEOs, CTOs and department heads) to turn complex insurance workflows into configurable solutions, owning delivery, production support and incident resolution.',
  'Delivered 180+ business modules across RFQ and plan management, E-Cashless claims, TPA portals, aviation insurance and flexible enrollment, integrating payment gateways, wellness platforms and TPAs.',
  'Helped grow the frontend team from 3 to 9 engineers and lead it hands-on: technical design, code review, mentoring, sprint and release planning, and frontend interviews.',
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
      { name: 'React', note: 'Primary environment since 2020, on React 19 in production' },
      { name: 'React Native', note: 'Production mobile applications' },
      { name: 'JavaScript', note: 'Deep, everyday fluency' },
      { name: 'TypeScript', note: 'Daily use, including React Native apps' },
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
/* Posts, projects and case study pages                                */
/* ------------------------------------------------------------------ */

/**
 * Written in src/data/source/*.ts and filtered at build time, so drafts and
 * hidden projects never reach the browser. Full text loads with its own page.
 */
export { CASE_PAGES, POSTS, PROJECTS } from 'virtual:published'
export type { BlogPost, CasePage, CasePageSection, Project } from 'virtual:published'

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

/* ------------------------------------------------------------------ */
/* GitHub activity                                                     */
/* ------------------------------------------------------------------ */

export const GITHUB_SECTION = {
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
