import { useState } from 'react'
import ClientPortal from './ClientPortal'
import { DEMO, type DemoClient, type DemoRole } from '../data/content'

const quote = (values: readonly string[]) => `[${values.map((value) => `'${value}'`).join(', ')}]`

/** The config as readable source, one entry per line so two configs can be compared. */
function configLines(client: DemoClient, role: DemoRole): { key: string; text: string }[] {
  return [
    { key: 'client', text: `client: '${client.id}',` },
    { key: 'type', text: `type: '${client.type}',` },
    { key: 'accent', text: `accent: '${client.theme.accent}',` },
    { key: 'radius', text: `radius: ${client.theme.radius},` },
    { key: 'nav', text: `nav: '${client.nav}',` },
    { key: 'products', text: `products: ${quote(client.products.map((item) => item.toLowerCase()))},` },
    { key: 'modules', text: `modules: ${quote(client.modules)},` },
    { key: 'role', text: `role: '${role}',` },
    { key: 'can', text: `can: ${quote(client.can[role])},` },
  ]
}

const segment = (selected: boolean) =>
  `flex min-h-10 items-center gap-2 rounded-md px-3 text-small font-medium transition-colors duration-200 sm:px-4 ${
    selected ? 'bg-ink text-paper' : 'text-ink-muted hover:text-ink'
  }`

type Selection = { client: DemoClient; role: DemoRole }

export default function TenantDemo() {
  const [current, setCurrent] = useState<Selection>({ client: DEMO.clients[0], role: 'employee' })
  const [previous, setPrevious] = useState<Selection | null>(null)

  const select = (next: Partial<Selection>) => {
    if ((next.client ?? current.client) === current.client && (next.role ?? current.role) === current.role) return
    setPrevious(current)
    setCurrent({ ...current, ...next })
  }

  const lines = configLines(current.client, current.role)
  const before = previous && configLines(previous.client, previous.role)
  const changed = (i: number) => before !== null && before[i].text !== lines[i].text
  const changedCount = lines.filter((_, i) => changed(i)).length

  return (
    <figure className="on-dark rounded-2xl border border-line bg-panel p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 px-1 pb-3 sm:pb-4">
        <div role="group" aria-label={DEMO.clientLabel} className="flex items-center gap-1">
          <span aria-hidden className="mr-2 hidden text-small text-ink-faint sm:inline">
            {DEMO.clientLabel}
          </span>
          {DEMO.clients.map((client) => (
            <button
              key={client.id}
              type="button"
              aria-pressed={client === current.client}
              onClick={() => select({ client })}
              className={segment(client === current.client)}
            >
              <span
                aria-hidden
                className="h-3 w-3 border border-white/30"
                style={{ backgroundColor: client.theme.accent, borderRadius: Math.min(client.theme.radius, 6) }}
              />
              {client.name}
            </button>
          ))}
        </div>
        <div role="group" aria-label={DEMO.roleLabel} className="flex items-center gap-1">
          <span aria-hidden className="mr-2 hidden text-small text-ink-faint sm:inline">
            {DEMO.roleLabel}
          </span>
          {DEMO.roles.map((role) => (
            <button
              key={role.id}
              type="button"
              aria-pressed={role.id === current.role}
              onClick={() => select({ role: role.id })}
              className={segment(role.id === current.role)}
            >
              {role.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:gap-4 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7 lg:min-h-[25.75rem]">
          <ClientPortal client={current.client} viewer={current.role} />
        </div>

        <div className="flex min-w-0 flex-col rounded-lg border border-line bg-paper-sunk py-4 lg:col-span-5">
          <pre className="flex-1 whitespace-pre-wrap font-mono text-xs leading-relaxed text-ink-muted sm:text-ui sm:leading-relaxed">
            <code>
              <span className="block px-4 sm:px-5">{'{'}</span>
              {lines.map((line, i) => (
                <span
                  key={line.key}
                  className={`block py-px pl-9 pr-4 [overflow-wrap:anywhere] transition-colors duration-500 sm:pl-10 ${
                    changed(i) ? 'bg-accent-tint text-ink' : ''
                  }`}
                >
                  {line.text}
                </span>
              ))}
              <span className="block px-4 sm:px-5">{'}'}</span>
            </code>
          </pre>
          <p aria-live="polite" className="mt-4 px-4 text-ui text-ink-faint sm:px-5">
            {changedCount === 0
              ? 'Switch client or role to see what the config changes.'
              : `${changedCount} of ${lines.length} lines changed. No component did.`}
          </p>
        </div>
      </div>

      <figcaption className="max-w-3xl px-1 pb-1 pt-4 text-small text-ink-muted">{DEMO.caption}</figcaption>
    </figure>
  )
}
