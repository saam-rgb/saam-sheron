import { healthcareCaseStudy } from './healthcare'
import { getProject, type ProjectSlug } from './projects'
import { restaurantCaseStudy } from './restaurant'
import { SITE_URL, site } from './site'
import { trailedCaseStudy } from './trailed'

/** Per-route metadata. Used by the pages (client side) and by scripts/prerender.mjs (static <head> at build time). */
export interface PageSeo {
  title: string
  description: string
  path: string
  type: 'website' | 'article'
  noindex?: boolean
}

export const homeSeo: PageSeo = {
  title: 'Saam Sheron — Product-minded Software Engineer',
  description:
    'Saam Sheron is a product-minded software engineer building healthcare software, e-commerce and operational tools.',
  path: '/',
  type: 'website',
}

const subtitles: Record<ProjectSlug, string> = {
  'healthcare-platform': healthcareCaseStudy.subtitle,
  trailed: trailedCaseStudy.subtitle,
  'restaurant-management-system': restaurantCaseStudy.subtitle,
}

export function caseStudySeo(slug: ProjectSlug): PageSeo {
  const project = getProject(slug)
  return {
    title: `${project.title} — Saam Sheron`,
    description: subtitles[slug],
    path: project.path,
    type: 'article',
  }
}

export const notFoundSeo: PageSeo = {
  title: 'Page not found — Saam Sheron',
  description: 'This page does not exist.',
  path: '/404',
  type: 'website',
  noindex: true,
}

/** Only real URLs go into sameAs. Anything still a placeholder is left out. */
const sameAs = [site.social.linkedin, site.social.github].filter(
  (url): url is string => typeof url === 'string' && url.startsWith('http'),
)

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: 'Software Engineer',
  url: SITE_URL,
  ...(sameAs.length > 0 ? { sameAs } : {}),
}

/** Routes that get their own static HTML file at build time. */
export const prerenderedRoutes: { seo: PageSeo; jsonLd?: Record<string, unknown> }[] = [
  { seo: homeSeo, jsonLd: personJsonLd },
  { seo: caseStudySeo('healthcare-platform') },
  { seo: caseStudySeo('trailed') },
  { seo: caseStudySeo('restaurant-management-system') },
]
