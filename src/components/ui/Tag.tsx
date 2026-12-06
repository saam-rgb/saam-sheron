import type { ReactNode } from 'react'

const tones = {
  default: 'border-line bg-surface',
  accent: 'border-ink bg-accent',
} as const

interface TagProps {
  children: ReactNode
  tone?: keyof typeof tones
  className?: string
}

export function Tag({ children, tone = 'default', className = '' }: TagProps) {
  return (
    <span
      className={`inline-flex h-7 items-center rounded-tag border px-2.5 font-mono text-[12px] leading-none text-ink ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
