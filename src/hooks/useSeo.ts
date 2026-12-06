import { useEffect } from 'react'
import { SITE_URL, site } from '../content/site'

interface SeoOptions {
  title: string
  description: string
  /** Route path, e.g. "/work/trailed". */
  path: string
  /** Absolute URL or site-relative path. */
  image?: string
  type?: 'website' | 'article'
  /** Adds <meta name="robots" content="noindex"> (e.g. for the 404 page). */
  noindex?: boolean
  /** Structured data to embed as JSON-LD while this page is shown. Pass a stable (module-level) object. */
  jsonLd?: Record<string, unknown>
}

// Default share image (1200×630). Replace public/og/default.png with a designed one any time.
const DEFAULT_OG_IMAGE = '/og/default.png'

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.rel = 'canonical'
    document.head.appendChild(el)
  }
  el.href = href
}

export function useSeo({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  noindex = false,
  jsonLd,
}: SeoOptions) {
  useEffect(() => {
    const url = `${SITE_URL}${path === '/' ? '' : path}` || SITE_URL
    const imageUrl = /^https?:/.test(image) ? image : `${SITE_URL}${image}`

    document.title = title
    setCanonical(url)
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', imageUrl)
    setMeta('property', 'og:site_name', site.name)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', imageUrl)
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow')

    // The prerendered HTML ships its own JSON-LD for first paint; replace it so there is never a duplicate.
    document.head.querySelectorAll('script[data-seo-static]').forEach((el) => el.remove())
    let script: HTMLScriptElement | null = null
    if (jsonLd) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.textContent = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }
    return () => script?.remove()
  }, [title, description, path, image, type, noindex, jsonLd])
}
