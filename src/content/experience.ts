import type { Copy } from './types'

export interface ExperienceEntry {
  dates: string
  role: string
  org: Copy
}

/** Newest first. */
export const experience: ExperienceEntry[] = [
  { dates: 'Apr 2025 — Jul 2026', role: 'Junior Software Engineer', org: 'Live Medica · Healthcare RIS/PACS' },
  { dates: 'Jan — Nov 2024', role: 'Full-stack web development training', org: { placeholder: 'Provider' } },
  { dates: 'May 2022 — May 2023', role: 'Software Developer', org: { placeholder: 'Company' } },
]
