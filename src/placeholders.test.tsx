import { cleanup, render, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, expect, it } from 'vitest'
import App from './App'

/**
 * Content safety check. Renders every route and collects each <Placeholder> / <ImagePlaceholder>
 * still on the page. Fails the production build while any remain.
 *
 * Override for preview deploys: ALLOW_PLACEHOLDERS=true (see `npm run build:preview`).
 */
const routes = [
  { path: '/', name: 'Home' },
  { path: '/work/healthcare-platform', name: 'Healthcare case study' },
  { path: '/work/trailed', name: 'Trailed case study' },
  { path: '/work/restaurant-management-system', name: 'Restaurant case study' },
]

afterEach(cleanup)

it('has no placeholder content left', async () => {
  const report: { name: string; path: string; items: string[] }[] = []

  for (const route of routes) {
    const { container, unmount } = render(
      <MemoryRouter initialEntries={[route.path]}>
        <App />
      </MemoryRouter>,
    )
    // Case studies are lazy-loaded; wait until the real page (not the skeleton) has rendered.
    await waitFor(() => expect(container.querySelector('main#content')).not.toBeNull())
    const items = [...container.querySelectorAll('[data-placeholder]')].map((el) =>
      (el.textContent ?? '').replace(/\s+/g, ' ').trim(),
    )
    report.push({ ...route, items })
    unmount()
  }

  const total = report.reduce((n, r) => n + r.items.length, 0)
  const checklist = report
    .filter((r) => r.items.length > 0)
    .map((r) => `\n${r.name} (${r.path}): ${r.items.length}\n${r.items.map((i) => `  [ ] ${i}`).join('\n')}`)
    .join('\n')

  if (total === 0) return

  if (process.env.ALLOW_PLACEHOLDERS === 'true') {
    console.warn(`\nALLOW_PLACEHOLDERS=true: ${total} placeholder(s) still on the site.${checklist}\n`)
    return
  }

  throw new Error(
    `${total} placeholder(s) are still on the site. Fill them in (src/content/ and the pages), ` +
      `or set ALLOW_PLACEHOLDERS=true for a preview build.\n${checklist}\n`,
  )
}, 30_000)
