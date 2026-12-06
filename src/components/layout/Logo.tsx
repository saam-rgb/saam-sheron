import { Link } from 'react-router-dom'
import { site } from '../../content/site'

interface LogoProps {
  tone?: 'light' | 'dark'
  onClick?: () => void
}

export function Logo({ tone = 'light', onClick }: LogoProps) {
  return (
    <Link to="/" onClick={onClick} className="inline-flex min-h-touch items-center gap-3">
      <span
        aria-hidden
        className={`flex h-8 w-8 items-center justify-center rounded-button font-mono text-[13px] ${
          tone === 'light' ? 'bg-ink text-accent' : 'border border-ink-3 bg-ink-2 text-accent'
        }`}
      >
        SS
      </span>
      <span className={`font-display text-[17px] font-semibold tracking-display ${tone === 'light' ? 'text-ink' : 'text-bg'}`}>
        {site.name}
      </span>
    </Link>
  )
}
