import { lazy, Suspense, useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'

// Home is the landing page and stays in the main bundle; the rest load on demand.
const Blog = lazy(() => import('./pages/Blog'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const CasePage = lazy(() => import('./pages/CasePage'))
const Play = lazy(() => import('./pages/Play'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollManager() {
  const { pathname, hash } = useLocation()
  // On first load, jump straight to the section: a smooth scroll started while
  // the page is still hydrating gets dropped.
  const firstRun = useRef(true)

  useEffect(() => {
    const behavior: ScrollBehavior = firstRun.current ? 'auto' : 'smooth'
    firstRun.current = false
    if (hash) {
      const raw = decodeURIComponent(hash.slice(1))
      // Layer links select a layer but scroll to the "Architecture" heading.
      const id = raw.startsWith('layer-') ? 'architecture' : raw
      let frame = 0
      let tries = 0
      const scroll = () => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior, block: 'start' })
          return
        }
        if (tries++ < 30) frame = requestAnimationFrame(scroll)
      }
      frame = requestAnimationFrame(scroll)
      return () => cancelAnimationFrame(frame)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    // pathname is intentional: a new route without a hash scrolls back to top.
    // oxlint-disable-next-line react/exhaustive-effect-dependencies
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-hidden">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Suspense fallback={null}><Blog /></Suspense>} />
          <Route path="/blog/:slug" element={<Suspense fallback={null}><BlogPost /></Suspense>} />
          <Route path="/work/:slug" element={<Suspense fallback={null}><CasePage /></Suspense>} />
          <Route path="/play" element={<Suspense fallback={null}><Play /></Suspense>} />
          <Route path="*" element={<Suspense fallback={null}><NotFound /></Suspense>} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
