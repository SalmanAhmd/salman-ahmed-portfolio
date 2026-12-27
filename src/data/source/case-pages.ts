/**
 * Read at build time only (see plugins/published-content.ts). Never import this
 * file from app code: that would put drafts in the public bundle.
 */
export type CasePageSection = {
  heading: string
  body: string[]
  list?: string[]
  code?: { caption: string; source: string }
}

export type CasePageSource = {
  slug: string
  title: string
  summary: string
  facts: { label: string; value: string }[]
  sections: CasePageSection[]
  /** Drafts stay in the file but are not published (no page, link or sitemap URL). */
  draft?: boolean
}

export const ALL_CASE_PAGES: CasePageSource[] = [
  {
    slug: 'one-core-many-clients',
    title: 'One core repository, many clients',
    summary:
      'Shared code lives in one core repository. Each client repository extends it and holds only the code and modules that belong to that client.',
    // Unpublished until two things are settled: how client repositories consume and
    // extend the core, and whether FynTune is fine with the structure being described.
    draft: true,
    facts: [
      { label: 'Platform', value: '9M+ users, 11 insurance brokers and 1 insurer' },
      { label: 'Structure', value: 'One core repository, extended by client repositories' },
    ],
    sections: [
      {
        heading: 'Problem',
        body: [
          'Configuration covers most of the differences between clients: branding, products, permissions and rules. It does not cover modules that only one client uses, and those still need somewhere to live.',
        ],
      },
      {
        heading: 'Decision',
        body: [
          'I moved to a multi-repository system. The main, common code is in one repository, and each client has its own repository that extends it.',
          'Client-specific code and modules live in the client repository, so shared code has one home and client code stays isolated from everyone else.',
        ],
      },
    ],
  },
  {
    slug: 'modernizing-the-build',
    title: 'Modernizing a React build in stages',
    summary:
      'A 14-minute production build now takes roughly 10 seconds. It took two Vite moves and a dead-code audit, and each step was separate, so a problem always had a short list of causes.',
    facts: [
      { label: 'Production build', value: '14 minutes to 3 (Create React App to Vite 6), later 2.4 minutes to roughly 10 seconds (Vite 6 to 8)' },
      { label: 'Build output', value: '16MB to 6MB (Vite upgrade plus dead-code removal)' },
      { label: 'Dead code removed', value: '~513 files, 83.6k lines' },
      { label: 'Dev server startup', value: '45% faster (Create React App to Vite 6)' },
    ],
    sections: [
      {
        heading: 'Constraint',
        body: [
          'The platform had been shipping since 2020 and enterprise clients depended on it. A feature freeze was not an option, so every step had to end in something we could release.',
        ],
      },
      {
        heading: 'Approach',
        body: ['I kept the efforts apart instead of running one large migration:'],
        list: [
          'Move from Create React App to Vite, and settle environment variables and older dependencies there.',
          'Audit the repository for dead and duplicated code, and remove it in small batches.',
          'Upgrade Vite from 6 to 8 on the smaller codebase.',
        ],
      },
      {
        heading: 'Tools find candidates, people decide',
        body: [
          'jscpd finds duplicated logic, unimported finds files nothing reaches, and knip finds unused exports and dependencies. None of them knows intent: a file with no importers can still be reached through a dynamic import or a route registry.',
          'I sorted findings into clearly dead, probably dead and unclear. Anything touching notifications, permission rendering or tenant configuration was checked by hand, because a mistake there is a production incident rather than a smaller diff.',
        ],
      },
      {
        heading: 'Trade-off',
        body: [
          'Staging takes longer on the calendar than one big push, and the codebase carries transitional setup in the meantime. In return, a failure after any step had few possible causes, and feature work continued throughout.',
        ],
      },
      {
        heading: 'What I would do differently',
        body: [
          'Schedule the cleanup. An occasional large audit is expensive and easy to postpone, while a small recurring one stays cheap.',
        ],
      },
    ],
  },
  {
    slug: 'upgrading-forms-behind-an-adapter',
    title: 'Upgrading hundreds of forms through one adapter',
    summary:
      'React Hook Form v5 to v7 changed how every field registers. An internal adapter absorbed that change once, so call sites stayed untouched.',
    facts: [
      { label: 'Scope', value: 'Hundreds of forms' },
      { label: 'Upgrade', value: 'React Hook Form v5 to v7' },
      { label: 'Call sites rewritten', value: 'None: the adapter kept their API' },
    ],
    sections: [
      {
        heading: 'Problem',
        body: [
          'Version 7 changed registration, controller usage, resolver wiring and error handling. Editing each form would have produced a long, repetitive diff with many chances to get something subtly wrong.',
        ],
      },
      {
        heading: 'Decision',
        body: [
          'Many of the forms shared one internal style, so I upgraded the seam between the forms and the library instead of the forms themselves.',
        ],
        list: [
          'Put the adapter in front of v5 with no behavior change, and ship that alone.',
          'Switch the adapter to v7 underneath.',
          'Check one form of each pattern: simple, nested, dynamic rows, conditional sections and asynchronous validation.',
        ],
        code: {
          caption: 'A simplified illustration of the idea, not production code.',
          source: `// v5: register returns a ref
<input name="email" ref={register({ required: true })} />

// v7: register takes the name and returns props
<input {...register('email', { required: true })} />

// Adapter: forms use Field, and only this file knows the library version
export function Field({ name, label, rules }) {
  const { register, formState } = useFormContext()
  return (
    <label>
      {label}
      <input
        {...register(name, rules)}
        aria-invalid={Boolean(formState.errors[name])}
      />
    </label>
  )
}`,
        },
      },
      {
        heading: 'Trade-off',
        body: [
          'An adapter is one more layer to learn, and it can hide library behavior that a form needs. It pays off when many call sites share a pattern. For a handful of forms, a direct upgrade is clearer.',
          'It is also meant to be temporary. As forms are revisited they can use the v7 API directly, and the adapter shrinks until it can be deleted.',
        ],
      },
      {
        heading: 'What carries over',
        body: [
          'When an upgrade would make the same mechanical change in hundreds of files, look for the one place that can absorb it before looking for a faster way to edit them all.',
        ],
      },
    ],
  },
]
