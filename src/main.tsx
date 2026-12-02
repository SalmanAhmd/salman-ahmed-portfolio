import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import '@fontsource-variable/schibsted-grotesk/wght.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import './index.css'

// The site used hash routing until late 2026 (`/#/blog/<slug>`, `/#/#work`).
// Send those old links to the real pages.
const legacy = window.location.hash.startsWith('#/')
  ? new URL(window.location.hash.slice(1), window.location.origin)
  : null
if (legacy && legacy.pathname !== window.location.pathname) {
  // Different page: load its prerendered HTML.
  window.location.replace(legacy.href)
} else {
  // Same page (e.g. `/#/#work` → `/#work`): fix the URL in place and boot.
  if (legacy) window.history.replaceState(null, '', legacy.href)
  const root = document.getElementById('root')!
  const app = (
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  )

  // Hydrate only when the prerendered HTML belongs to this URL. 404.html is
  // served for every unknown path, so it gets rendered from scratch instead.
  document.documentElement.setAttribute('data-app', '')
  const prerendered = root.dataset.route
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (prerendered && prerendered === path) {
    hydrateRoot(root, app)
  } else {
    root.textContent = ''
    createRoot(root).render(app)
  }
}
