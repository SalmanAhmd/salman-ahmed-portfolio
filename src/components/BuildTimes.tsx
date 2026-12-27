import { useState, type CSSProperties } from 'react'
import { BUILD_TIMES } from '../data/content'
import { useInView } from '../hooks'

const LONGEST = Math.max(...BUILD_TIMES.steps.map((step) => step.seconds))

/** Production build times drawn to scale. Bars play once in view, at 100x real speed. */
export default function BuildTimes() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4 })
  const [run, setRun] = useState(0)

  return (
    <div ref={ref}>
      <ol key={run} className={`space-y-5 ${inView ? 'is-running' : ''}`}>
        {BUILD_TIMES.steps.map((step, i) => (
          <li key={step.label}>
            <p className="flex items-baseline justify-between gap-4 text-small">
              <span className="text-ink-muted">{step.label}</span>
              <span className="font-medium text-ink">{step.value}</span>
            </p>
            <div aria-hidden className="mt-2 h-3 rounded-r-sm bg-paper-sunk">
              <div
                className={`build-bar h-full rounded-r-sm ${
                  i === BUILD_TIMES.steps.length - 1 ? 'bg-accent-deep' : 'bg-line-strong'
                }`}
                style={
                  {
                    width: `${(step.seconds / LONGEST) * 100}%`,
                    '--build-duration': `${step.seconds / 100}s`,
                  } as CSSProperties
                }
              />
            </div>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => setRun((value) => value + 1)}
        className="mt-5 min-h-10 text-small font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent-deep motion-reduce:hidden"
      >
        {BUILD_TIMES.replay}
      </button>
    </div>
  )
}
