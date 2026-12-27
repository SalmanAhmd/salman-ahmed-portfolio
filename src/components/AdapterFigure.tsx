import { useState } from 'react'
import { ADAPTER_FIGURE } from '../data/content'

const file = 'rounded-lg border border-line bg-paper-sunk'
const fileName = 'border-b border-line px-4 py-2 font-mono text-xs text-ink-muted'
const code = 'whitespace-pre-wrap p-4 font-mono text-xs leading-relaxed'

/** The form on the left never changes; switching versions only touches the adapter. */
export default function AdapterFigure() {
  const { callSite, adapterFile, versions, note } = ADAPTER_FIGURE
  const [active, setActive] = useState(0)

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className={file}>
          <p className={fileName}>{callSite.file}</p>
          <pre className={`${code} text-ink-muted`}>
            <code>{callSite.source}</code>
          </pre>
        </div>
        <div className={file}>
          <p className={fileName}>{adapterFile}</p>
          <pre className={`${code} text-ink`} aria-live="polite">
            <code key={active} className="portal-enter block">
              {versions[active].source}
            </code>
          </pre>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
        <div role="group" aria-label="React Hook Form version" className="flex gap-1">
          {versions.map((version, i) => (
            <button
              key={version.id}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`min-h-10 rounded-md px-4 text-small font-medium transition-colors duration-200 ${
                i === active ? 'bg-ink text-paper' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {version.id}
            </button>
          ))}
        </div>
        <p className="min-w-0 flex-1 basis-52 text-ui text-ink-faint">{note}</p>
      </div>
    </div>
  )
}
