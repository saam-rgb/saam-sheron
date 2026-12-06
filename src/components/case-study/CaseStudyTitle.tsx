import type { ReactNode } from 'react'
import type { MetaItem } from '../../content/caseStudy'
import { Container, CopyText, MonoLabel } from '../ui'

interface CaseStudyTitleProps {
  eyebrow: string
  title: string
  subtitle: string
  /** Optional stacked buttons in columns 10–12 on desktop. */
  actions?: ReactNode
  meta: MetaItem[]
  /** "xl" is the 120px headline used for short titles. */
  titleSize?: 'default' | 'xl'
}

const titleClasses = {
  default: 'text-[48px] leading-[0.98] min-[820px]:text-[84px]',
  xl: 'text-[56px] leading-[0.92] min-[820px]:text-[120px]',
}

export function CaseStudyTitle({ eyebrow, title, subtitle, actions, meta, titleSize = 'default' }: CaseStudyTitleProps) {
  return (
    <section className="pt-12 min-[820px]:pt-20">
      <Container>
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 min-[820px]:grid-cols-12 min-[820px]:items-end">
          <div className={actions ? 'min-[820px]:col-span-9' : 'min-[820px]:col-span-12'}>
            <MonoLabel>{eyebrow}</MonoLabel>
            <h1 className={`mb-0 mt-5 max-w-[980px] font-display font-medium ${titleClasses[titleSize]}`}>{title}</h1>
            <p className="mb-0 mt-6 max-w-[760px] text-[18px] leading-[1.5] text-muted min-[820px]:text-[22px]">{subtitle}</p>
          </div>
          {actions && (
            <div className="flex flex-col gap-3 min-[820px]:col-span-3 min-[820px]:col-start-10">{actions}</div>
          )}
        </div>

        <dl className="m-0 mt-14 grid grid-cols-1 gap-x-6 gap-y-6 border-t border-ink pt-6 min-[820px]:grid-cols-4">
          {meta.map((item) => (
            <div key={item.label}>
              <dt>
                <MonoLabel>{item.label}</MonoLabel>
              </dt>
              <dd className="m-0 mt-2 text-[16px] leading-snug">
                <CopyText value={item.value} />
                {item.suffix && (
                  <>
                    {' '}
                    <CopyText value={item.suffix} />
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
