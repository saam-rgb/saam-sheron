import type { DiagramData, MetaItem, NextProject } from './caseStudy'
import type { Copy } from './types'

export interface OrderState {
  name: string
  tone: 'default' | 'warn' | 'accent'
}

export interface BuildLogEntry {
  date: Copy
  entry: Copy
}

// Feature status lives in projects.ts (`features[].status`). Everything here is copy.
export const restaurantCaseStudy = {
  banner: {
    lead: 'In development.',
    text: "This page separates what's built from what's planned. Last updated",
  },

  eyebrow: 'Case study 03 · Full-stack project · Work in progress',
  title: 'Restaurant Management System',
  subtitle:
    'Modelling how a restaurant actually runs, from the order to the kitchen to the table, and building software around that flow rather than the other way round.',
  /** Status is added from projects.ts so it can't drift from the banner. */
  meta: [
    { label: 'Role', value: { placeholder: 'Solo or team: confirm' } },
    { label: 'Started', value: { placeholder: 'Month, year' } },
    { label: 'Stack', value: { placeholder: 'Frontend · backend · database' } },
  ] satisfies MetaItem[],

  board: {
    heading: 'Where the build stands',
    caption: 'Honest status · updated as I go',
    groups: [
      { status: 'built', title: 'Built and working', empty: 'Feature that works end to end' },
      { status: 'in-progress', title: 'In progress', empty: 'Feature you are building now' },
      { status: 'planned', title: 'Planned', empty: 'Feature you plan to build' },
    ] as const,
  },

  problem: {
    label: '(01) The problem',
    heading: 'A service is a set of hand-offs. Each one is a place where orders get lost.',
    body: 'Front of house takes the order, the kitchen prepares it, someone runs it to the table, and the bill has to match what was actually served. Software here earns its place by making those hand-offs reliable during the busiest hour of the night.',
    note: { placeholder: "What prompted the project, and whose problem you're solving." } satisfies Copy,
  },

  workflow: {
    label: '(02) Order workflow',
    heading: "The order's journey, modelled as states.",
    note: { placeholder: 'Confirm or edit the states to match your data model' } satisfies Copy,
    listLabel: 'Order states in sequence',
    states: [
      { name: 'Placed', tone: 'default' },
      { name: 'Sent to kitchen', tone: 'default' },
      { name: 'Preparing', tone: 'warn' },
      { name: 'Ready', tone: 'accent' },
      { name: 'Served', tone: 'default' },
      { name: 'Paid', tone: 'default' },
    ] satisfies OrderState[],
    edgeCasesLabel: 'Edge case',
    edgeCases: [
      'An item is changed after it reaches the kitchen.',
      'One table splits the bill across several payments.',
      'An order is cancelled after preparation has started.',
    ],
    edgeCasesNote: {
      placeholder: "Keep the edge cases you're handling; mark the rest as open questions",
    } satisfies Copy,
  },

  architecture: {
    label: '(03) System architecture',
    heading: 'How the pieces connect.',
    legend: { built: 'Built', planned: 'Planned' },
    // TODO: confirm each box. A solid box means built; set `status: 'planned'` on anything that is not.
    diagram: {
      columns: [['ordering', 'kitchen'], ['api'], ['database']],
      nodes: [
        {
          id: 'ordering',
          kind: 'Client',
          name: 'Staff / ordering view',
          detail: { placeholder: 'Framework' },
          description: 'Where staff place and follow orders.',
        },
        {
          id: 'kitchen',
          kind: 'Client',
          name: 'Kitchen view',
          detail: { placeholder: 'Built or planned?' },
          description: 'Where the kitchen sees incoming orders and moves them along.',
          status: 'planned',
        },
        {
          id: 'api',
          kind: 'Server',
          name: 'API',
          detail: { placeholder: 'Runtime · framework' },
          description: 'The single point both views talk to. It owns orders, the menu and tables.',
          tags: ['orders', 'menu', 'tables'],
          emphasis: true,
        },
        {
          id: 'database',
          kind: 'Data',
          name: 'Database',
          detail: { placeholder: 'Which one, and why' },
          description: 'Stores orders, the menu and tables.',
        },
      ],
      edges: [
        { from: 'ordering', to: 'api' },
        { from: 'kitchen', to: 'api' },
        { from: 'api', to: 'database' },
      ],
      ariaLabel:
        'Architecture diagram. The staff ordering view and the kitchen view both call one API, which stores orders, the menu and tables in the database.',
    } satisfies DiagramData,
    note: {
      placeholder:
        'A short note on the most important architectural decision so far: what you chose, what you rejected and why.',
    } satisfies Copy,
  },

  buildLog: {
    label: '(04) Build log',
    heading: 'Decisions, as they happen.',
    listLabel: 'Build log, newest first',
    /** Newest first. */
    entries: [
      { date: { placeholder: 'Date' }, entry: { placeholder: 'What you decided or learned, in one or two sentences' } },
      { date: { placeholder: 'Date' }, entry: { placeholder: 'What you decided or learned, in one or two sentences' } },
      { date: { placeholder: 'Date' }, entry: { placeholder: 'What you decided or learned, in one or two sentences' } },
    ] satisfies BuildLogEntry[],
    repoLink: 'Follow the repository',
  },

  next: {
    eyebrow: 'Back to case study · 01',
    title: 'Enterprise Healthcare Platform',
    href: '/work/healthcare-platform',
  } satisfies NextProject,
}
