import type { ElementType, ReactNode } from 'react'

export type MonoLabelTone = 'light' | 'dark' | 'accent' | 'ink'

const tones: Record<MonoLabelTone, string> = {
  light: 'text-muted',
  dark: 'text-muted-dark-2',
  accent: 'text-accent',
  ink: 'text-ink',
}

interface MonoLabelProps {
  tone?: MonoLabelTone
  as?: ElementType
  className?: string
  children: ReactNode
}

export function MonoLabel({ tone = 'light', as: Tag = 'span', className = '', children }: MonoLabelProps) {
  return (
    <Tag className={`font-mono text-[12px] uppercase leading-4 tracking-label ${tones[tone]} ${className}`}>
      {children}
    </Tag>
  )
}
