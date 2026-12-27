import { lazy, Suspense, useSyncExternalStore } from 'react'
import PageHeader from '../components/PageHeader'
import { PROFILE } from '../data/content'
import { useDocumentTitle } from '../hooks'

// The game reads localStorage and randomizes food placement, so it only renders
// in the browser; the prerendered page shows an empty board of the same size.
const SnakeGame = lazy(() => import('../components/SnakeGame'))
const noopSubscribe = () => () => {}

function BoardPlaceholder() {
  return <div aria-hidden className="aspect-square w-full max-w-[520px] mx-auto rounded-md bg-panel" />
}

export default function Play() {
  useDocumentTitle(`Snake — ${PROFILE.name}`)
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false)

  return (
    <div className="page">
      <div className="container-page">
        <div className="mx-auto max-w-4xl">
          <PageHeader
            back={{ to: '/', label: 'Back to portfolio' }}
            title="Snake: terminal edition"
            intro="A tiny game. A quick break. Back to building."
          />
          <div className="mt-10">
            {isClient ? (
              <Suspense fallback={<BoardPlaceholder />}>
                <SnakeGame />
              </Suspense>
            ) : (
              <BoardPlaceholder />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
