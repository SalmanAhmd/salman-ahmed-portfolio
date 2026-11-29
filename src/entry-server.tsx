// Build-time entry: renders a route to static HTML (see scripts/prerender.mjs).
import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App'

export { getPages, NOT_FOUND_META, renderHead, canonicalUrl } from './seo'

export async function render(url: string): Promise<string> {
  // prerender waits for lazy routes to resolve, unlike renderToString.
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
  return new Response(prelude).text()
}
