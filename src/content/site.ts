import type { Copy } from './types'

/** Single source of truth for the site's domain. No trailing slash. */
export const SITE_URL = 'https://saam-sheron.vercel.app'

export interface NavLink {
  label: string
  href: string
}

export interface Fact {
  label: string
  value: Copy
}

export interface PortraitImage {
  src: string
  /** WebP candidates, e.g. "/portrait-800.webp 800w, /portrait-1200.webp 1200w" */
  webpSrcSet?: string
  width: number
  height: number
  alt: string
}

export interface SiteContent {
  name: string
  role: string
  url: string
  hero: {
    eyebrow: string
    headline: { before: string; highlight: string; after: string }
    intro: string
    primaryCta: NavLink
    secondaryCta: NavLink
    portrait: { caption: string; figcaption: string; image: PortraitImage | null }
    facts: Fact[]
  }
  work: { label: string; heading: string; intro: string }
  nav: NavLink[]
  social: { github: string; linkedin: string; email: Copy }
  resumeHref: string
  approach: { label: string; heading: string; principles: { title: string; body: string }[] }
  experienceSection: { label: string; heading: string; verifyNote: string }
  capabilitiesSection: { label: string; heading: string }
  about: { label: string; photoCaption: string; statement: string; body: Copy }
  contact: {
    label: string
    heading: string
    elsewhereLabel: string
    resumeLabel: string
    resumeLinkText: string
    locationLabel: string
    location: Copy
    openToLabel: string
    openTo: Copy
  }
}

export const site: SiteContent = {
  name: 'Saam Sheron',
  role: 'Product-minded software engineer',
  url: SITE_URL,
  hero: {
    eyebrow: 'Product-minded software engineer',
    headline: { before: 'Building thoughtful software for ', highlight: 'real-world', after: ' problems.' },
    intro:
      "I'm Saam, a product-minded software engineer interested in building reliable, intuitive and maintainable digital products. I enjoy understanding problems, exploring solutions and turning ideas into working software.",
    primaryCta: { label: 'Explore selected work', href: '#work' },
    secondaryCta: { label: 'Download resume', href: '/resume.pdf' },
    portrait: {
      caption: '[Professional portrait: natural light, neutral background]',
      figcaption: 'Fig. 01 — Saam Sheron',
      // When a real portrait is ready, replace null with:
      // { src: '/portrait-1200.jpg', webpSrcSet: '/portrait-800.webp 800w, /portrait-1200.webp 1200w',
      //   width: 1200, height: 1500, alt: 'Saam Sheron' }
      image: null,
    },
    facts: [
      { label: 'Focus', value: 'Healthcare software, e-commerce and operational tools' },
      { label: 'Core stack', value: 'TypeScript, React, Vue.js 3, Node.js' },
      { label: 'Based in', value: 'Chennai, India. Open to work in any region' },
      { label: 'Status', value: 'Open to full-time roles and contract work' },
    ],
  },
  work: {
    label: '(01) Selected work',
    heading: 'Real products, and the decisions behind them.',
    intro:
      "Each case study covers the problem, my part in it, the trade-offs and what I'd do differently. Client interfaces are recreated, never screenshots.",
  },
  nav: [
    { label: 'Work', href: '#work' },
    { label: 'Approach', href: '#approach' },
    { label: 'Experience', href: '#experience' },
    { label: 'About', href: '#about' },
  ],
  social: {
    github: 'https://github.com/saam-rgb',
    linkedin: 'https://linkedin.com/in/saam-sheron',
    email: 'saamsallvin@gmail.com',
  },
  resumeHref: '/resume.pdf',
  approach: {
    label: '(02) Engineering approach',
    heading: 'Code is the last step, not the first.',
    principles: [
      { title: 'Problem before technology', body: 'Understand the problem before choosing the technology.' },
      { title: 'Design for the edges', body: 'Consider edge cases, reliability and maintainability.' },
      { title: 'Users and business, together', body: 'Make engineering decisions with user and business needs in mind.' },
      { title: 'Own it end to end', body: 'Take responsibility for implementation, testing and improvement.' },
    ],
  },
  experienceSection: {
    label: '(03) Experience',
    heading: "Where I've done the work.",
    verifyNote: 'Verify every date and employer against the final resume',
  },
  capabilitiesSection: { label: '(04) Capabilities', heading: 'Tools I can defend.' },
  about: {
    label: '(05) About',
    photoCaption: '[Second photograph: candid, at work]',
    statement:
      'I like the part before the code: working out what the problem really is, who it’s for, and what “done” should mean.',
    body: {
      placeholder:
        "Your words: what draws you to product development, how you learn, how you work with designers, PMs and other engineers, and what you're getting better at right now.",
    },
  },
  contact: {
    label: '(06) Contact',
    heading: "Have something worth building? Let's talk.",
    elsewhereLabel: 'Elsewhere',
    resumeLabel: 'Resume',
    resumeLinkText: 'Download PDF',
    locationLabel: 'Location',
    location: 'Chennai, India (IST). Open to work in any region',
    openToLabel: 'Open to',
    openTo: 'Full-time roles and contract work',
  },
}
