/**
 * Keyboard audit with real key presses: tab order and visible focus, mobile menu trap + Escape,
 * architecture diagram nodes, order stepper.   Usage: BASE_URL=... node scripts/keyboard.mjs
 */
import { chromium } from 'playwright-core'

const BASE = process.env.BASE_URL ?? 'http://localhost:4173'
const browser = await chromium.launch({ channel: 'chrome' })
let failures = 0
const check = (ok, msg) => { if (!ok) failures++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`) }

const describeFocus = (page) =>
  page.evaluate(() => {
    const el = document.activeElement
    const cs = getComputedStyle(el)
    const ring = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2
    const shadow = cs.boxShadow !== 'none'
    return { name: `${el.tagName.toLowerCase()} "${(el.getAttribute('aria-label') ?? el.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 32)}"`, ring, shadow, inView: el.getBoundingClientRect().height > 0 }
  })

// 1. Desktop tab order + visible focus
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto(BASE + '/', { waitUntil: 'networkidle' })
  const stops = []
  for (let i = 0; i < 80; i++) {
    await page.keyboard.press('Tab')
    const stop = await describeFocus(page)
    if (stop.name.startsWith('body')) break // tabbed past the last element, into the browser UI
    stops.push(stop)
  }
  console.log('Home tab order (first 14):', stops.slice(0, 14).map((s) => s.name).join('  ->  '))
  const noRing = stops.filter((s) => !s.ring && !s.shadow)
  check(noRing.length === 0, `every one of ${stops.length} tab stops on / shows a focus ring${noRing.length ? ': ' + noRing.map((s) => s.name).join(', ') : ''}`)
  check(stops[0].name.includes('Skip to content'), 'first tab stop is "Skip to content"')
  check(stops[1].name.includes('Saam Sheron') && /Work/.test(stops[2].name), 'logo, then nav links, in logical order')
  await ctx.close()
}

// 2. Mobile menu
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto(BASE + '/', { waitUntil: 'networkidle' })
  await page.locator('button[aria-label="Open menu"]').focus()
  await page.keyboard.press('Enter')
  check((await page.locator('[role=dialog]').count()) === 1, 'Enter opens the mobile menu')
  check((await page.locator('button[aria-label="Open menu"]').getAttribute('aria-expanded')) === 'true', 'trigger has aria-expanded="true"')
  let escaped = false
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press('Tab')
    if (!(await page.evaluate(() => !!document.activeElement?.closest('[role=dialog]')))) escaped = true
  }
  check(!escaped, 'focus stays trapped inside the open menu across 14 Tab presses')
  await page.keyboard.press('Shift+Tab')
  check(await page.evaluate(() => !!document.activeElement?.closest('[role=dialog]')), 'Shift+Tab stays inside the menu')
  await page.keyboard.press('Escape')
  check((await page.locator('[role=dialog]').count()) === 0, 'Escape closes the menu')
  check(await page.evaluate(() => document.activeElement?.getAttribute('aria-label') === 'Open menu'), 'focus returns to the menu button')
  await ctx.close()
}

// 3. Diagram + stepper
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto(BASE + '/work/trailed', { waitUntil: 'networkidle' })
  const nodes = page.locator('[role=group] [tabindex="0"]')
  check((await nodes.count()) === 5, 'diagram has 5 keyboard-focusable nodes')
  await nodes.nth(0).focus()
  await page.keyboard.press('Tab')
  check(await page.evaluate(() => document.activeElement === document.querySelectorAll('[role=group] [tabindex="0"]')[1]), 'Tab moves between diagram nodes in order')
  check((await page.locator('[role=tooltip]').count()) === 1, 'focusing a node shows its tooltip')
  check(await page.evaluate(() => document.activeElement.getAttribute('aria-describedby') === document.querySelector('[role=tooltip]').id), 'tooltip is linked with aria-describedby')
  await page.keyboard.press('Escape')
  check((await page.locator('[role=tooltip]').count()) === 0, 'Escape dismisses the tooltip')

  await page.goto(BASE + '/work/restaurant-management-system', { waitUntil: 'networkidle' })
  const next = page.getByRole('button', { name: 'Next state' })
  await next.focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Space')
  const announced = await page.locator('[role=status][aria-live=polite]').last().textContent()
  check(/Preparing, step 3 of 6/.test(announced ?? ''), `stepper works with Enter and Space and announces it ("${announced}")`)
  check((await page.locator('[aria-current="step"]').innerText()).includes('Preparing'), 'current state marked aria-current="step"')
  await ctx.close()
}

await browser.close()
console.log(failures === 0 ? '\nAll keyboard checks passed.' : `\n${failures} keyboard check(s) failed.`)
process.exit(failures === 0 ? 0 : 1)
