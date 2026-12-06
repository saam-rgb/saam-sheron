import type { Copy } from '../../content/types'
import { Container, CopyText } from '../ui'

interface StatusBannerProps {
  lead: string
  text: string
  lastUpdated: Copy
}

/** Full-width project status notice, announced to assistive tech. */
export function StatusBanner({ lead, text, lastUpdated }: StatusBannerProps) {
  return (
    <div role="status" className="border-b border-ink bg-accent">
      <Container className="flex min-h-[52px] items-center gap-3 py-3">
        <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full bg-ink" />
        <p className="m-0 text-[14px] leading-[1.4] text-ink">
          <strong className="font-semibold">{lead}</strong> {text} <CopyText value={lastUpdated} tone="ink" />.
        </p>
      </Container>
    </div>
  )
}
