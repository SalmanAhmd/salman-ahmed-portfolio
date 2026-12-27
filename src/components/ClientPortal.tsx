import type { CSSProperties } from 'react'
import { DEMO, type DemoClient, type DemoRole } from '../data/content'

type Props = {
  client: DemoClient
  viewer: DemoRole
  /** Id of a case study layer: its parts of the screen stay lit, the rest dims. */
  highlight?: string
}

/**
 * A miniature benefits portal rendered entirely from a client config. There is
 * no per-client branch in here: that is the point it exists to make. It is a
 * picture of an app, so its buttons are plain text, not controls.
 *
 * `data-layer` names the architecture layers (CASE_LAYERS ids) behind each part.
 */
export default function ClientPortal({ client, viewer, highlight }: Props) {
  const { theme, nav, products, modules, can } = client
  const side = nav === 'side'

  return (
    <div
      className="portal on-light flex h-full flex-col overflow-hidden bg-paper"
      data-highlight={highlight}
      style={{ '--client-accent': theme.accent, '--client-radius': `${theme.radius}px` } as CSSProperties}
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
        <p data-layer="tenant" className="flex items-center gap-2.5 text-body font-semibold tracking-tight">
          <span aria-hidden className="portal-mark h-6 w-6" />
          {client.name}
        </p>
        <p data-layer="shell" className="rounded-md px-1 text-ui text-ink-muted">
          {DEMO.roles.find((item) => item.id === viewer)?.label}
        </p>
      </div>

      <div className={`flex flex-1 flex-col ${side ? 'sm:flex-row' : ''}`}>
        <ul
          data-layer="shell"
          className={`flex shrink-0 flex-wrap gap-x-5 gap-y-1 px-4 py-2.5 text-ui text-ink-muted sm:px-5 ${
            side ? 'portal-tint sm:w-36 sm:flex-col sm:flex-nowrap sm:py-4' : 'border-b border-line'
          }`}
        >
          <li className="font-semibold text-ink">Home</li>
          {modules.map((id) => (
            <li key={id} className="portal-enter">
              {DEMO.modules[id].title}
            </li>
          ))}
        </ul>

        <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-5">
          <div>
            <p data-layer="shell" className="w-fit text-ui text-ink-muted">{viewer === 'hr' ? 'Policies you manage' : 'Your cover'}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {products.map((product) => (
                <li
                  key={product}
                  data-layer="api"
                  className="portal-tile portal-enter flex items-center gap-2 border border-line px-3 py-1.5 text-small font-medium"
                >
                  {product}
                  <span className="text-ui font-normal text-ink-faint">Active</span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="grid grid-cols-2 gap-2">
            {modules.map((id) => (
              <li
                key={id}
                data-layer="features shared"
                className="portal-tile portal-enter border border-line bg-paper-raised px-3 py-2.5"
              >
                <p className="text-small font-medium">{DEMO.modules[id].title}</p>
                <p className="mt-0.5 text-ui text-ink-faint">{DEMO.modules[id].note}</p>
              </li>
            ))}
          </ul>

          <ul className="mt-auto flex flex-wrap gap-2 pt-1">
            {can[viewer].map((action, i) => (
              <li
                key={`${viewer}-${action}`}
                data-layer="permissions shared"
                className={`portal-enter px-3.5 py-2 text-ui font-medium ${
                  i === 0 ? 'portal-fill' : 'portal-tile border border-line-strong'
                }`}
              >
                {DEMO.actions[action]}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
