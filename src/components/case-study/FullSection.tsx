import type { ReactNode } from 'react'
import { Reveal } from '../motion/Reveal'
import { Container, MonoLabel } from '../ui'

interface FullSectionProps {
  label: string
  heading: string
  /** "sand" gives a full-bleed tinted background. */
  tone?: 'default' | 'sand'
  /** Optional content aligned to the right of the heading on desktop. */
  aside?: ReactNode
  children: ReactNode
}

/** Full-width case-study section: label and heading on top, content below. */
export function FullSection({ label, heading, tone = 'default', aside, children }: FullSectionProps) {
  return (
    <section
      className={`py-section-sm min-[820px]:py-[96px] ${tone === 'sand' ? 'bg-sand' : 'border-t border-line'}`}
    >
      <Container>
        <div className="flex flex-col gap-4 min-[820px]:flex-row min-[820px]:items-end min-[820px]:justify-between min-[820px]:gap-10">
          <Reveal>
            <MonoLabel>{label}</MonoLabel>
            <h2 className="mb-0 mt-4 max-w-[760px] font-display text-[30px] font-medium leading-[1.08] min-[820px]:text-[40px]">
              {heading}
            </h2>
          </Reveal>
          {aside && <div className="max-w-[320px] text-[14px] leading-[1.5] min-[820px]:text-right">{aside}</div>}
        </div>
        <div className="mt-12">{children}</div>
      </Container>
    </section>
  )
}
