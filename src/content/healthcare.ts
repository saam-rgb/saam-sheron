import type { MetaItem, NextProject } from './caseStudy'
import type { Copy } from './types'

export interface AreaOfWork {
  letter: string
  title: string
  description: string
  contribution: Copy
}

export interface DebugStep {
  number: string
  title: string
  line: string
}

export const healthcareCaseStudy = {
  eyebrow: 'Case study 01 · Professional work',
  title: 'Enterprise Healthcare Platform',
  subtitle:
    'Building and supporting radiology workflow software, where interfaces have to keep pace with clinicians and failures surface in live clinical use.',
  meta: [
    { label: 'Role', value: 'Junior Software Engineer' },
    { label: 'Company', value: 'Live Medica' },
    { label: 'Period', value: 'Apr 2025 — Jul 2026' },
    { label: 'Stack', value: { placeholder: 'Technologies you used here' } },
  ] satisfies MetaItem[],

  confidentiality:
    'This was commercial healthcare software. Interfaces are recreated, descriptions are generalized, and no source code, internal screenshots, architecture or patient information is shown.',

  context: {
    label: '(01) Context',
    heading: "Radiology runs on two linked systems, and on clinicians' attention.",
    body: 'A Radiology Information System (RIS) handles orders, scheduling and reports. A Picture Archiving and Communication System (PACS) stores and displays the images. Radiologists move between both all day, often across several monitors, working through a queue in which urgent studies must never be missed.',
    productNote: {
      placeholder: 'One or two sentences on the product you worked on and who used it, in general terms.',
    } satisfies Copy,
  },

  role: {
    label: '(02) My role',
    heading: 'What I owned, and what we delivered as a team.',
    individual: {
      label: 'Individual contribution',
      items: [
        { placeholder: 'Feature or module you built' },
        { placeholder: 'Issue you investigated and fixed' },
        { placeholder: 'Something you improved without being asked' },
      ] satisfies Copy[],
    },
    team: {
      label: 'Team context',
      items: [
        { placeholder: 'Team size and who you worked with' },
        { placeholder: 'What the team shipped that you contributed to' },
        { placeholder: 'How work was reviewed and released' },
      ] satisfies Copy[],
    },
  },

  areas: {
    label: '(03) Areas of work',
    heading: 'Five areas, each with its own constraints.',
    items: [
      {
        letter: 'A',
        title: 'Radiologist worklist',
        description: 'The queue radiologists read from. Prioritisation, filtering and status have to be right, every time.',
        contribution: { placeholder: 'What you built or changed, and the decision behind it' },
      },
      {
        letter: 'B',
        title: 'Multi-monitor functionality',
        description: 'Windows that stay in sync across screens, so the worklist and the images never fall out of step.',
        contribution: { placeholder: 'What you built or changed, and the decision behind it' },
      },
      {
        letter: 'C',
        title: 'Settings and management',
        description: 'Configuration screens administrators rely on to tailor the system to their department.',
        contribution: { placeholder: 'What you built or changed, and the decision behind it' },
      },
      {
        letter: 'D',
        title: 'Role-based functionality',
        description:
          'Different users see and can do different things. Getting permissions wrong is both a usability and a safety problem.',
        contribution: { placeholder: 'What you built or changed, and the decision behind it' },
      },
      {
        letter: 'E',
        title: 'Production troubleshooting',
        description: 'Diagnosing issues reported from live environments, where the people waiting on a fix are clinicians.',
        contribution: { placeholder: 'An issue you diagnosed, how you found it and what you changed' },
      },
    ] satisfies AreaOfWork[],
  },

  debugging: {
    label: '(04) How I debug in production',
    heading: 'Calm, methodical, and finished with a fix that stays fixed.',
    steps: [
      { number: '01', title: 'Reproduce', line: 'Turn a report into steps that fail reliably.' },
      { number: '02', title: 'Isolate', line: 'Narrow it to data, environment, or code.' },
      { number: '03', title: 'Fix', line: 'The smallest change that fixes the root cause.' },
      { number: '04', title: 'Verify', line: 'Confirm it in the conditions it failed in.' },
      { number: '05', title: 'Prevent', line: "A guard, test or note so it doesn't come back." },
    ] satisfies DebugStep[],
    noteLabel: 'Note',
    note: { placeholder: 'Confirm this matches how you actually worked, and adjust it if not' } satisfies Copy,
  },

  takeaway: {
    label: '(05) What I took away',
    body: { placeholder: 'The one lesson from this work that changed how you build software' } satisfies Copy,
  },

  next: { eyebrow: 'Next case study · 02', title: 'Trailed', href: '/work/trailed' } satisfies NextProject,
}
