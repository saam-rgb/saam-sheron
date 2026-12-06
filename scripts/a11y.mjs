/**
 * Accessibility audit: axe-core on every route (desktop + mobile, reduced motion on so reveals are visible),
 * plus checks axe doesn't cover: heading structure, touch targets, new-tab links, console errors,
 * and the mobile menu / architecture diagram in their open states.
 *
 * Usage:  npm run build:preview && npm run preview     (in one terminal)
 *         npm run audit:a11y                            (in another)
 * Env:    BASE_URL (default http://localhost:4173)
 */
import { AxeBuilder } from '@axe-core/playwright'
import { chromium } from 'playwright-core'

const BASE = process.env.BASE_URL ?? 'http://localhost:4173'
const ROUTES = ['/', '/work/healthcare-platform', '/work/trailed', '/work/restaurant-management-system', '/this-page-does-not-exist']
const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']

const browser = await chromium.launch({ channel: 'chrome' })
let failures = 0
const log = (...a) => console.log(...a)

async function structureChecks(page) {
  return page.evaluate(() => {
    const out = []
    const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')]
    const h1s = hs.filter((h) => h.tagName === 'H1')
    if (h1s.length !== 1) out.push(`expected exactly one <h1>, found ${h1s.length}`)
    let prev = 0
    for (const h of hs) {
      const level = +h.tagName[1]
      if (prev && level > prev + 1) out.push(`heading level skipped: h${prev} -> h${level} ("${h.textContent.trim().slice(0, 40)}")`)
      prev = level
    }
    const landmarks = { header: document.querySelectorAll('body header').length, main: document.querySelectorAll('main').length }
    if (landmarks.main !== 1) out.push(`expected one <main>, found ${landmarks.main}`)
    // links that open a new tab must say so
    for (const a of document.querySelectorAll('a[target="_blank"]')) {
      if (!/new tab/i.test(a.textContent ?? '') && !/new tab/i.test(a.getAttribute('aria-label') ?? ''))
        out.push(`new-tab link without announcement: ${a.href}`)
      if (!/noopener/.test(a.rel)) out.push(`new-tab link without rel=noopener: ${a.href}`)
    }
    // <img> must carry dimensions
    for (const img of document.querySelectorAll('img'))
      if (!img.getAttribute('width') || !img.getAttribute('height')) out.push(`<img> without width/height: ${img.src}`)
    // touch targets (visible, interactive)
    for (const el of document.querySelectorAll('a[href], button, [tabindex="0"], summary, input, select, textarea')) {
      const r = el.getBoundingClientRect()
      const cs = getComputedStyle(el)
      if (r.width === 0 || r.height === 0 || cs.visibility === 'hidden' || r.bottom < -1 || r.top > 1e6) continue
      if (el.closest('[aria-hidden="true"]')) continue
      if (r.height < 43.5 || r.width < 43.5) {
        // skip the skip-link (off-screen until focused)
        if (el.textContent?.trim() === 'Skip to content') continue
        out.push(`touch target ${Math.round(r.width)}x${Math.round(r.height)}: <${el.tagName.toLowerCase()}> "${(el.textContent ?? '').trim().slice(0, 30)}"`)
      }
    }
    return out
  })
}

for (const vp of VIEWPORTS) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, reducedMotion: 'reduce' })
  for (const route of ROUTES) {
    const page = await context.newPage()
    const consoleProblems = []
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && consoleProblems.push(`${m.type()}: ${m.text()}`))
    page.on('pageerror', (e) => consoleProblems.push(`pageerror: ${e.message}`))
    await page.goto(BASE + route, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    const axe = await new AxeBuilder({ page }).withTags(TAGS).analyze()
    const issues = structureChecks ? await structureChecks(page) : []
    const label = `${vp.name.padEnd(7)} ${route}`
    const bad = axe.violations.length + issues.length + consoleProblems.length
    failures += bad
    log(`${bad === 0 ? 'PASS' : 'FAIL'}  ${label}  (axe: ${axe.violations.length} violations, ${axe.passes.length} rules passed)`)
    for (const v of axe.violations) {
      log(`   axe [${v.impact}] ${v.id}: ${v.help}`)
      for (const n of v.nodes.slice(0, 4)) log(`      ${n.target.join(' ')}\n      ${(n.failureSummary ?? '').split('\n').slice(1, 3).join(' | ')}`)
    }
    for (const i of issues) log('   check:', i)
    for (const c of consoleProblems) log('   console:', c)
    await page.close()
  }

  // Open states: mobile menu, diagram node focused, order stepper
  const page = await context.newPage()
  if (vp.name === 'mobile') {
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    await page.click('button[aria-label="Open menu"]')
    const axe = await new AxeBuilder({ page }).withTags(TAGS).analyze()
    failures += axe.violations.length
    log(`${axe.violations.length ? 'FAIL' : 'PASS'}  mobile  / (menu open)  axe: ${axe.violations.length}`)
    for (const v of axe.violations) log(`   axe [${v.impact}] ${v.id}: ${v.help} -> ${v.nodes[0]?.target.join(' ')}`)
  }
  await page.goto(BASE + '/work/trailed', { waitUntil: 'networkidle' })
  await page.locator('[role=group] [tabindex="0"]').nth(2).focus()
  const axeDiagram = await new AxeBuilder({ page }).withTags(TAGS).analyze()
  failures += axeDiagram.violations.length
  log(`${axeDiagram.violations.length ? 'FAIL' : 'PASS'}  ${vp.name.padEnd(7)} /work/trailed (diagram node focused, tooltip open)  axe: ${axeDiagram.violations.length}`)
  for (const v of axeDiagram.violations) log(`   axe [${v.impact}] ${v.id}: ${v.help} -> ${v.nodes[0]?.target.join(' ')}`)
  await page.close()
  await context.close()
}

await browser.close()
log(failures === 0 ? '\nAll accessibility checks passed.' : `\n${failures} issue(s) found.`)
process.exit(failures === 0 ? 0 : 1)
