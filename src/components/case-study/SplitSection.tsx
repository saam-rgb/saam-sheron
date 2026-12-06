import type { ReactNode } from 'react'
import { Reveal } from '../motion/Reveal'
import { Container, MonoLabel } from '../ui'

interface SplitSectionProps {
  label: string
  heading?: string
  children?: ReactNode
}

/** Case-study section with the label in columns 1–3 and the content in columns 5–12. */
export function SplitSection({ label, heading, children }: SplitSectionProps) {
  return (
    <section className="border-t border-line py-section-sm min-[820px]:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 gap-x-6 gap-y-6 min-[820px]:grid-cols-12">
          <div className="min-[820px]:col-span-3">
            <Reveal>
              <MonoLabel>{label}</MonoLabel>
            </Reveal>
          </div>
          <div className="min-[820px]:col-span-8 min-[820px]:col-start-5">
            {heading && (
              <Reveal>
                <h2 className="m-0 font-display text-[30px] font-medium leading-[1.08] min-[820px]:text-[40px]">{heading}</h2>
              </Reveal>
            )}
            {children}
          </div>
        </div>
      </Container>
    </section>
  )
}

/** Body paragraph matching the SplitSection copy style. */
export function Prose({ children }: { children: ReactNode }) {
  return <p className="mb-0 mt-6 max-w-[680px] text-[18px] leading-[1.7]">{children}</p>
}
