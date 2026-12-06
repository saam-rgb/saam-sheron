import { useEffect } from 'react'
import { isPlaceholder, type Copy } from '../../content/types'

let warnTimer: number | undefined

/** Dev-only: after the page settles, warn how many placeholders are rendered. */
function scheduleWarning() {
  if (!import.meta.env.DEV) return
  window.clearTimeout(warnTimer)
  warnTimer = window.setTimeout(() => {
    const count = document.querySelectorAll('[data-placeholder]').length
    if (count > 0) {
      console.warn(`[portfolio] ${count} placeholder${count === 1 ? '' : 's'} on this page still need real content.`)
    }
  }, 100)
}

const tones = { light: 'text-muted', dark: 'text-muted-dark', ink: 'text-ink' } as const

interface PlaceholderProps {
  children: string
  /** "dark" for use on ink backgrounds (keeps contrast). */
  tone?: 'light' | 'dark' | 'ink'
  className?: string
}

export function Placeholder({ children, tone = 'light', className = '' }: PlaceholderProps) {
  useEffect(scheduleWarning, [])
  return (
    <em data-placeholder className={`italic ${tones[tone]} ${className}`}>
      [{children}]
    </em>
  )
}

const DEFAULT_PLACEHOLDER = 'to be written'

/** Renders real copy as-is; renders `{ placeholder }` / `null` as a <Placeholder>. */
export function CopyText({
  value,
  fallback = DEFAULT_PLACEHOLDER,
  tone,
}: {
  value: Copy
  fallback?: string
  tone?: 'light' | 'dark' | 'ink'
}) {
  if (!isPlaceholder(value)) return <>{value}</>
  return <Placeholder tone={tone}>{value?.placeholder ?? fallback}</Placeholder>
}
