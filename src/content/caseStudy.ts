import type { Copy } from './types'

/** Types shared by every case-study page. */

export interface MetaItem {
  label: string
  value: Copy
  /** Optional trailing text, e.g. a placeholder for something still to confirm. */
  suffix?: Copy
}

export interface NextProject {
  eyebrow: string
  title: string
  href: string
}

export interface Screenshot {
  src: string
  /** WebP version of the same image. */
  webpSrc?: string
  width: number
  height: number
  alt: string
}

export interface DiagramNode {
  id: string
  kind: string
  name: string
  detail: Copy
  /** Short text shown in the hover/focus tooltip. */
  description: string
  tags?: string[]
  tone?: 'default' | 'dark'
  /** Thicker border for the central node. */
  emphasis?: boolean
  /** "planned" nodes are drawn dashed and transparent. Omit for built / not applicable. */
  status?: 'built' | 'planned'
}

export interface DiagramEdge {
  from: string
  to: string
}

export interface DiagramData {
  /** Node ids per column, left to right. Three columns. */
  columns: string[][]
  nodes: DiagramNode[]
  edges: DiagramEdge[]
  /** Describes the whole flow in words, for assistive tech. */
  ariaLabel: string
}
