import type { DiagramData, MetaItem, NextProject, Screenshot } from './caseStudy'
import type { Copy } from './types'

export interface FeatureCell {
  category: string
  title: string
  note: Copy
  /** Rendered dark with an accent label. */
  highlight?: boolean
}

export interface Decision {
  question: string
  answer: Copy
}

export const trailedCaseStudy = {
  eyebrow: 'Case study 02 · Full-stack project',
  title: 'Trailed',
  subtitle:
    'A full-stack e-commerce platform: a storefront for shoppers and a protected admin side for running the store.',
  actions: { live: 'Live site', repo: 'Source on GitHub' },
  meta: [
    { label: 'Type', value: 'Full-stack project' },
    { label: 'Role', value: { placeholder: 'Solo or team: confirm' } },
    { label: 'When', value: { placeholder: 'Year' } },
    {
      label: 'Stack',
      value: 'React, Redux Toolkit, RTK Query, Firebase',
      suffix: { placeholder: '+ backend' },
    },
  ] satisfies MetaItem[],

  /** Real screenshots. While empty, a recreated storefront mockup is shown instead. */
  screenshots: [] as Screenshot[],
  mockupCaption: 'Swap for real screenshots of your own project',

  goal: {
    label: '(01) The goal',
    heading: 'A complete store, not a demo of one feature.',
    body: 'Trailed covers the whole loop a real shop needs: browsing products, managing a cart, placing an order, and running the store from a separate admin area with its own authentication.',
    note: { placeholder: 'Why you built it, what you wanted to learn or prove, and who it was for.' } satisfies Copy,
  },

  features: {
    label: '(02) What it does',
    heading: 'Shopper side and admin side.',
    cells: [
      { category: 'Shopper', title: 'Product browsing', note: { placeholder: 'Listing, filtering, detail pages: what you built' } },
      { category: 'Shopper', title: 'Shopping cart', note: { placeholder: 'How cart state works and where it persists' } },
      { category: 'Shopper', title: 'Cash on delivery', note: { placeholder: 'Checkout flow and order creation' } },
      { category: 'Shopper', title: 'Firebase + Google sign-in', note: { placeholder: 'Customer accounts and session handling' } },
      {
        category: 'Admin',
        title: 'JWT-protected admin',
        note: { placeholder: 'What admins can manage and how routes are protected' },
        highlight: true,
      },
      { category: 'Data layer', title: 'Redux Toolkit + RTK Query', note: { placeholder: 'What lives in slices vs. the API cache' } },
    ] satisfies FeatureCell[],
  },

  architecture: {
    label: '(03) Architecture',
    heading: 'Two kinds of user, two auth paths, one API.',
    verifyNote: 'Check every box and arrow against the real project before publishing',
    diagram: {
      columns: [['storefront', 'admin'], ['api'], ['firebase', 'database']],
      nodes: [
        {
          id: 'storefront',
          kind: 'Client',
          name: 'Storefront',
          detail: 'React · RTK Query',
          description: 'Where shoppers browse products, fill a cart and place orders. Server data comes through RTK Query.',
        },
        {
          id: 'admin',
          kind: 'Client',
          name: 'Admin panel',
          detail: 'React · JWT in requests',
          description: 'The protected side for running the store. Every request carries a JWT.',
          tone: 'dark',
        },
        {
          id: 'api',
          kind: 'Server',
          name: 'API',
          detail: { placeholder: 'Node.js · Express: confirm' },
          description: 'One API serves both clients. It verifies the admin JWT before touching orders or products.',
          tags: ['verifies JWT', 'orders', 'products'],
          emphasis: true,
        },
        {
          id: 'firebase',
          kind: 'Service',
          name: 'Firebase Auth',
          detail: 'Google sign-in for shoppers',
          description: 'Handles shopper accounts and Google sign-in, separately from the admin JWT path.',
        },
        {
          id: 'database',
          kind: 'Data',
          name: 'Database',
          detail: { placeholder: 'Which one: confirm' },
          description: 'Stores products and orders. The API is the only thing that reads or writes it.',
        },
      ],
      edges: [
        { from: 'storefront', to: 'api' },
        { from: 'admin', to: 'api' },
        { from: 'api', to: 'database' },
        { from: 'storefront', to: 'firebase' },
      ],
      ariaLabel:
        'Architecture diagram. The storefront and the admin panel both call one API. The admin panel sends a JWT, which the API verifies. Shoppers sign in with Google through Firebase Auth from the storefront. The API reads and writes the database.',
    } satisfies DiagramData,
  },

  decisions: {
    label: '(04) Decisions',
    heading: "Choices I'd defend in an interview.",
    items: [
      {
        question: 'Why RTK Query for server data?',
        answer: { placeholder: 'What you considered instead, why you chose it, and the trade-off.' },
      },
      {
        question: 'Why separate auth for shoppers and admins?',
        answer: { placeholder: 'Firebase for customers, JWT for admin: the reasoning and the risks.' },
      },
      {
        question: 'Why cash on delivery?',
        answer: { placeholder: 'Scope, audience or market reason, and what you\u2019d add next.' },
      },
    ] satisfies Decision[],
  },

  nextTime: {
    label: '(05) Next time',
    main: { placeholder: "What you'd change if you rebuilt Trailed today" } satisfies Copy,
    limits: { placeholder: 'Known limitations, honestly stated: testing, payments, scale.' } satisfies Copy,
  },

  next: {
    eyebrow: 'Next case study · 03',
    title: 'Restaurant Management System',
    href: '/work/restaurant-management-system',
  } satisfies NextProject,
}
