import type { Copy } from './types'

export type ProjectSlug = 'healthcare-platform' | 'trailed' | 'restaurant-management-system'

/** Where the project as a whole stands. */
export type ProjectStatus = 'complete' | 'in-development'

export const projectStatusLabel: Record<ProjectStatus, string> = {
  complete: 'Complete',
  'in-development': 'In development',
}

/** Where one feature stands. This single field drives every status shown on a case-study page. */
export type FeatureStatus = 'built' | 'in-progress' | 'planned'

export interface Feature {
  name: Copy
  status: FeatureStatus
}

export interface CaseStudySection {
  heading: string
  body: Copy
}

/** How a project appears in the homepage "Selected work" list. */
export interface ProjectCard {
  label: string
  tag: string
  tagTone: 'default' | 'accent'
  items: { style: 'list' | 'tags'; values: string[] }
  linkLabel: string
}

export interface Project {
  slug: ProjectSlug
  path: string
  title: string
  kind: string
  status: ProjectStatus
  /** When the status information was last reviewed. Shown on in-development pages. */
  lastUpdated: Copy
  /** Feature-level status, used by the progress board. */
  features: Feature[]
  year: Copy
  role: Copy
  summary: Copy
  stack: string[]
  links: { live: string | null; repo: string | null }
  outcome: Copy
  card: ProjectCard
  sections: CaseStudySection[]
}

const standardSections = (): CaseStudySection[] => [
  { heading: 'Problem', body: null },
  { heading: 'Approach', body: null },
  { heading: 'Outcome', body: null },
]

export const projects: Project[] = [
  {
    slug: 'healthcare-platform',
    path: '/work/healthcare-platform',
    title: 'Enterprise Healthcare Platform',
    kind: 'Healthcare / RIS-PACS',
    status: 'complete',
    lastUpdated: null,
    features: [],
    year: null,
    role: null,
    summary:
      'Product work on radiology information and imaging workflows, where reliability matters and every click costs a clinician time.',
    stack: ['React', 'Vue 3', 'TypeScript'],
    links: { live: null, repo: null },
    outcome: null,
    card: {
      label: '01 / Professional',
      tag: 'Healthcare · RIS/PACS',
      tagTone: 'default',
      items: {
        style: 'list',
        values: [
          'Radiologist worklist',
          'Multi-monitor functionality',
          'Settings, management and role-based modules',
          'Production troubleshooting',
        ],
      },
      linkLabel: 'Read case study',
    },
    sections: standardSections(),
  },
  {
    slug: 'trailed',
    path: '/work/trailed',
    title: 'Trailed',
    kind: 'E-commerce',
    status: 'complete',
    lastUpdated: null,
    features: [],
    year: null,
    role: null,
    summary:
      'A full-stack e-commerce platform, from product browsing to checkout, with a separate admin side for managing the store.',
    stack: ['React', 'Firebase', 'Redux Toolkit', 'RTK Query'],
    links: { live: 'https://trailed-v2.vercel.app/', repo: 'https://github.com/saam-rgb/Trailed-v2' },
    outcome: null,
    card: {
      label: '02 / Full-stack project',
      tag: 'E-commerce',
      tagTone: 'default',
      items: {
        style: 'tags',
        values: [
          'Product browsing',
          'Shopping cart',
          'Cash on delivery',
          'Firebase + Google auth',
          'JWT admin',
          'Redux Toolkit',
          'RTK Query',
        ],
      },
      linkLabel: 'Read case study',
    },
    sections: standardSections(),
  },
  {
    slug: 'restaurant-management-system',
    path: '/work/restaurant-management-system',
    title: 'Restaurant Management System',
    kind: 'Operations software',
    status: 'in-development',
    lastUpdated: { placeholder: 'date' },
    // Placeholders only: replace each with a real feature and set its status honestly.
    // Add as many as you need. The progress board groups them by `status`.
    features: [
      { name: { placeholder: 'Feature that works end to end' }, status: 'built' },
      { name: { placeholder: 'Feature you are building now' }, status: 'in-progress' },
      { name: { placeholder: 'Feature you plan to build' }, status: 'planned' },
    ],
    year: null,
    role: null,
    summary:
      'Modelling how a restaurant actually runs, from order to kitchen to table. This is a work in progress, and the case study separates what is built from what is planned.',
    stack: [],
    links: { live: null, repo: null },
    outcome: null,
    card: {
      label: '03 / Full-stack project',
      tag: '● In development',
      tagTone: 'accent',
      items: {
        style: 'list',
        values: [
          'Restaurant operational workflows',
          'Order management',
          'System architecture',
          'Frontend/backend integration',
        ],
      },
      linkLabel: 'Follow the build',
    },
    sections: standardSections(),
  },
]

export const getProject = (slug: ProjectSlug): Project => {
  const project = projects.find((p) => p.slug === slug)
  if (!project) throw new Error(`Unknown project: ${slug}`)
  return project
}
