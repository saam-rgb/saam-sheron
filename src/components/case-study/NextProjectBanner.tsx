import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { NextProject } from '../../content/caseStudy'
import { Container, MonoLabel } from '../ui'

export function NextProjectBanner({ eyebrow, title, href }: NextProject) {
  return (
    <Link to={href} className="next-banner on-dark block bg-ink py-12 text-bg min-[820px]:py-[72px]">
      <Container className="flex items-center justify-between gap-6">
        <div>
          <MonoLabel tone="dark">{eyebrow}</MonoLabel>
          <div className="mt-3 font-display text-[36px] font-medium leading-none tracking-display min-[820px]:text-[56px]">
            {title}
          </div>
        </div>
        <span
          aria-hidden
          className="next-circle flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-ink min-[820px]:h-[72px] min-[820px]:w-[72px]"
        >
          <ArrowRight size={28} />
        </span>
      </Container>
    </Link>
  )
}
