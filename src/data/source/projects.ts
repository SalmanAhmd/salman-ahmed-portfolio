/**
 * Read at build time only (see plugins/published-content.ts). Never import this
 * file from app code: that would put hidden projects in the public bundle.
 */
export type ProjectSource = {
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
  /** 1600×1000 screenshot in public/work. Projects without one are listed as text. */
  image?: string
  /** Hidden projects stay in the file but are not shown on the site. */
  hidden?: boolean
}

export const ALL_PROJECTS: ProjectSource[] = [
  {
    id: 'ebp',
    title: 'Employee Benefit Platform',
    subtitle: 'Large-scale InsurTech platform',
    kind: 'Product',
    status: 'Ongoing',
    fromScratch: true,
    problem:
      'Insurance brokers and insurers each need their own products, branding, permissions and rules, but maintaining separate frontends for every tenant does not scale in cost, quality or speed.',
    solution:
      'A multi-tenant React platform: tenant resolved at the shell, permissions read from the backend, business rules consumed as data, and 300+ feature modules composed into 550+ routes, with broker and insurer applications separated into independent repositories as it grew.',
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
    stack: ['React Native', 'React', 'JavaScript', 'TypeScript', 'API integration'],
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
    image: '/work/life-os.webp',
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
    image: '/work/linkcraft.webp',
  },
  {
    id: 'mac-clipboard',
    hidden: true,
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
    hidden: true,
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
    hidden: true,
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
    hidden: true,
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
    hidden: true,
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
    hidden: true,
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
