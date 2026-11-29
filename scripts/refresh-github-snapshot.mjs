// Refreshes the GitHub contribution snapshot used when the live API is unavailable.
//   public/github-snapshot.json  full calendar, fetched at runtime as a fallback
//   src/data/github-totals.json  per-year totals, bundled for the loading state
// Never fails the build: if the API is unreachable, the existing snapshot is kept.
import { readFile, writeFile } from 'node:fs/promises'

const USERNAME = 'SalmanAhmd'
const url = `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=all`
const root = new URL('..', import.meta.url)

try {
  const response = await fetch(url, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(20_000),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const payload = await response.json()
  if (!payload?.total || !Array.isArray(payload.contributions) || payload.contributions.length === 0) {
    throw new Error('unexpected payload shape')
  }

  const today = new Date().toISOString().slice(0, 10)
  const contributions = payload.contributions
    .filter((day) => day.date <= today)
    .map(({ date, count, level }) => ({ date, count, level }))

  await writeFile(
    new URL('public/github-snapshot.json', root),
    JSON.stringify({ fetchedAt: new Date().toISOString(), total: payload.total, contributions }),
  )
  await writeFile(
    new URL('src/data/github-totals.json', root),
    `${JSON.stringify(payload.total, null, 2)}\n`,
  )
  console.log(`GitHub snapshot refreshed: ${contributions.length} days, ${today}`)
} catch (error) {
  const existing = await readFile(new URL('public/github-snapshot.json', root), 'utf8').catch(() => null)
  const fetchedAt = existing ? JSON.parse(existing).fetchedAt : 'never'
  console.warn(`GitHub snapshot not refreshed (${error.message}); keeping snapshot from ${fetchedAt}`)
}
