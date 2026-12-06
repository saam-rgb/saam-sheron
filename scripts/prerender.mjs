/**
 * Post-build step. Crawlers and link-preview bots (LinkedIn, Slack, X, ...) don't run JavaScript, so each
 * route needs its own <head> in the HTML itself. This writes dist/<route>/index.html with that route's
 * title, description, canonical, Open Graph, Twitter and JSON-LD tags, inlines the (small) stylesheet to
 * remove a render-blocking request, and preloads the two fonts the first paint needs.
 *
 * The metadata comes from src/content/seo.ts, the same source the pages use at runtime.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { createServer } from 'vite'

const DIST = 'dist'
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { prerenderedRoutes } = await vite.ssrLoadModule('/src/content/seo.ts')
const { SITE_URL, site } = await vite.ssrLoadModule('/src/content/site.ts')
await vite.close()

const template = await fs.readFile(path.join(DIST, 'index.html'), 'utf8')

// Inline the stylesheet (font URLs inside it are absolute, so this is safe on every route).
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/)
if (!cssLink) throw new Error('prerender: stylesheet link not found in dist/index.html')
const css = await fs.readFile(path.join(DIST, cssLink[1]), 'utf8')

// Preload only the fonts above the fold: Instrument Sans 500 (headings) and Inter 400 (body).
const assets = await fs.readdir(path.join(DIST, 'assets'))
const preloads = ['instrument-sans-latin-500-normal', 'inter-latin-400-normal']
  .map((stem) => assets.find((f) => f.startsWith(stem) && f.endsWith('.woff2')))
  .filter(Boolean)
  .map((f) => `    <link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const meta = (attr, key, content) => `    <meta ${attr}="${key}" content="${esc(content)}" />`

function headFor({ seo, jsonLd }) {
  const url = `${SITE_URL}${seo.path === '/' ? '' : seo.path}`
  const image = `${SITE_URL}/og/default.png`
  return [
    `    <link rel="canonical" href="${url}" />`,
    meta('name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow'),
    meta('property', 'og:title', seo.title),
    meta('property', 'og:description', seo.description),
    meta('property', 'og:type', seo.type),
    meta('property', 'og:url', url),
    meta('property', 'og:image', image),
    meta('property', 'og:site_name', site.name),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', seo.title),
    meta('name', 'twitter:description', seo.description),
    meta('name', 'twitter:image', image),
    jsonLd ? `    <script type="application/ld+json" data-seo-static>${JSON.stringify(jsonLd).replace(/</g, '\u003c')}</script>` : '',
  ]
    .filter(Boolean)
    .join('\n')
}

for (const route of prerenderedRoutes) {
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(route.seo.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, meta('name', 'description', route.seo.description).trim())
    .replace(cssLink[0], `<style>${css}</style>`)
    .replace('</head>', `${preloads}\n${headFor(route)}\n  </head>`)

  const file = route.seo.path === '/' ? path.join(DIST, 'index.html') : path.join(DIST, route.seo.path, 'index.html')
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, html)
  console.log(`prerender: ${route.seo.path.padEnd(40)} -> ${file}`)
}
