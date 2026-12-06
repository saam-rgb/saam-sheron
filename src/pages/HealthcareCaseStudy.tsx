import { Lock } from 'lucide-react'
import {
  Callout,
  CaseStudyLayout,
  CaseStudyTitle,
  DarkSection,
  FullSection,
  Prose,
  SplitSection,
} from '../components/case-study'
import { MultiMonitorMockup } from '../components/mockups'
import { Container, CopyText, MonoLabel } from '../components/ui'
import { healthcareCaseStudy as cs } from '../content/healthcare'
import { caseStudySeo } from '../content/seo'
import { useSeo } from '../hooks/useSeo'


export default function HealthcareCaseStudy() {
  useSeo(caseStudySeo('healthcare-platform'))

  return (
    <CaseStudyLayout next={cs.next}>
      <CaseStudyTitle eyebrow={cs.eyebrow} title={cs.title} subtitle={cs.subtitle} meta={cs.meta} />

      <Container className="mb-16 mt-14 min-[820px]:mb-24">
        <MultiMonitorMockup />
        <div className="mt-6">
          <Callout icon={Lock}>{cs.confidentiality}</Callout>
        </div>
      </Container>

      <SplitSection label={cs.context.label} heading={cs.context.heading}>
        <Prose>{cs.context.body}</Prose>
        <Prose>
          <CopyText value={cs.context.productNote} />
        </Prose>
      </SplitSection>

      <DarkSection label={cs.role.label} heading={cs.role.heading}>
        <div className="grid grid-cols-1 border-t border-ink-3 min-[820px]:grid-cols-2">
          {[
            { group: cs.role.individual, tone: 'accent' as const },
            { group: cs.role.team, tone: 'dark' as const },
          ].map(({ group, tone }, i) => (
            <div
              key={group.label}
              className={
                i === 0
                  ? 'border-b border-ink-3 py-8 min-[820px]:border-b-0 min-[820px]:border-r min-[820px]:pr-10'
                  : 'py-8 min-[820px]:pl-10'
              }
            >
              <MonoLabel tone={tone}>{group.label}</MonoLabel>
              <ul className="m-0 mt-5 flex list-none flex-col gap-3 p-0">
                {group.items.map((item, j) => (
                  <li key={j} className="flex gap-3 text-[16px] leading-[1.5]">
                    <span aria-hidden className="font-mono text-muted-dark-2">
                      →
                    </span>
                    <span>
                      <CopyText value={item} tone="dark" />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </DarkSection>

      <FullSection label={cs.areas.label} heading={cs.areas.heading}>
        <ol className="m-0 list-none border-t border-ink p-0">
          {cs.areas.items.map((area) => (
            <li
              key={area.letter}
              className="grid grid-cols-1 gap-x-6 gap-y-4 border-b border-line py-8 min-[820px]:grid-cols-[80px_1fr_1fr]"
            >
              <MonoLabel>{area.letter}</MonoLabel>
              <div>
                <h3 className="m-0 font-display text-[22px] font-medium leading-[1.15] min-[820px]:text-[26px]">{area.title}</h3>
                <p className="mb-0 mt-3 text-[16px] leading-[1.6] text-muted">{area.description}</p>
              </div>
              <p className="m-0 text-[16px] leading-[1.6]">
                <CopyText value={area.contribution} />
              </p>
            </li>
          ))}
        </ol>
      </FullSection>

      <SplitSection label={cs.debugging.label} heading={cs.debugging.heading}>
        <ol className="m-0 mt-10 grid list-none grid-cols-1 gap-4 p-0 min-[560px]:grid-cols-2 min-[1000px]:grid-cols-3">
          {cs.debugging.steps.map((step) => (
            <li key={step.number} className="rounded-card border border-line bg-surface p-5">
              <MonoLabel>{step.number}</MonoLabel>
              <h3 className="mb-0 mt-3 font-display text-[20px] font-medium leading-tight">{step.title}</h3>
              <p className="mb-0 mt-2 text-[14px] leading-[1.5] text-muted">{step.line}</p>
            </li>
          ))}
          <li className="rounded-card border border-dashed border-line-strong p-5">
            <MonoLabel>{cs.debugging.noteLabel}</MonoLabel>
            <p className="mb-0 mt-3 text-[14px] leading-[1.5]">
              <CopyText value={cs.debugging.note} />
            </p>
          </li>
        </ol>
      </SplitSection>

      <SplitSection label={cs.takeaway.label}>
        <p className="m-0 font-display text-[26px] font-medium leading-[1.2] min-[820px]:text-[32px]">
          <CopyText value={cs.takeaway.body} />
        </p>
      </SplitSection>
    </CaseStudyLayout>
  )
}
