import type { ReactNode } from 'react'
import { Reveal } from '../motion/Reveal'
import { Container, MonoLabel } from '../ui'

interface DarkSectionProps {
  label: string
  heading: string
  /** Optional line directly under the heading. */
  intro?: ReactNode
  children: ReactNode
}

export function DarkSection({ label, heading, intro, children }: DarkSectionProps) {
  return (
    <section className="on-dark bg-ink py-section-sm text-bg min-[820px]:py-[100px]">
      <Container>
        <Reveal>
        <MonoLabel tone="accent">{label}</MonoLabel>
        <h2 className="mb-0 mt-4 max-w-[760px] font-display text-[30px] font-medium leading-[1.08] min-[820px]:text-[40px]">
          {heading}
        </h2>
        </Reveal>
        {intro && <div className="mt-4 text-[16px] leading-[1.5]">{intro}</div>}
        <div className="mt-12">{children}</div>
      </Container>
    </section>
  )
}
