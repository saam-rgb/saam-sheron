const tones = {
  dark: 'bg-ink-4', // on dark surfaces
  light: 'bg-line-strong', // on light surfaces
  ink: 'bg-ink', // strong title bar on light surfaces
} as const

interface SkeletonBarProps {
  width?: string
  tone?: keyof typeof tones
  /** Height in px. */
  height?: number
  className?: string
}

/** Stands in for text in decorative mockups. Never put real names in these. */
export function SkeletonBar({ width = '100%', tone = 'dark', height = 8, className = '' }: SkeletonBarProps) {
  return <div aria-hidden style={{ width, height }} className={`shrink-0 rounded-bar ${tones[tone]} ${className}`} />
}
