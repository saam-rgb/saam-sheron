import { ArrowUp } from 'lucide-react'
import { site } from '../../content/site'
import { Container, MonoLabel } from '../ui'

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex items-center justify-between gap-4">
        <MonoLabel>© 2026 {site.name}</MonoLabel>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0 })
          }}
          className="inline-flex min-h-touch items-center gap-1 font-mono text-[12px] uppercase tracking-label text-muted hover:text-ink"
        >
          Back to top <ArrowUp aria-hidden size={14} />
        </a>
      </Container>
    </footer>
  )
}
