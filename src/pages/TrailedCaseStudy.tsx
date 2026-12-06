import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import {
  ArchitectureDiagram,
  CaseStudyLayout,
  CaseStudyTitle,
  FullSection,
  Prose,
  SplitSection,
} from '../components/case-study'
import { StorefrontMockup } from '../components/mockups'
import { Button, Container, CopyText, MonoLabel, Placeholder } from '../components/ui'
import { getProject } from '../content/projects'
import { trailedCaseStudy as cs } from '../content/trailed'
import { caseStudySeo } from '../content/seo'
import { useSeo } from '../hooks/useSeo'

const project = getProject('trailed')

/** External link button. With no URL it renders a disabled button, never a dead "#" link. */
function ExternalButton({ href, variant, children }: { href: string | null; variant: 'accent' | 'outline'; children: string }) {
  if (!href) {
    return (
      <Button
        variant={variant}
        icon={ArrowUpRight}
        aria-disabled="true"
        onClick={(e) => e.preventDefault()}
        className="cursor-not-allowed opacity-50 hover:opacity-50"
      >
        {children}
        <span className="sr-only"> (link not available yet)</span>
      </Button>
    )
  }
  return (
    <Button variant={variant} icon={ArrowUpRight} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in new tab)</span>
    </Button>
  )
}

function HeroVisual(): ReactNode {
  if (cs.screenshots.length > 0) {
    return (
      <div className="grid grid-cols-1 gap-6 min-[820px]:grid-cols-2">
        {cs.screenshots.map((shot) => (
          <picture key={shot.src}>
            {shot.webpSrc && <source type="image/webp" srcSet={shot.webpSrc} />}
            <img
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-mockup border border-line"
            />
          </picture>
        ))}
      </div>
    )
  }
  return (
    <>
      <div className="rounded-mockup-lg bg-sand p-4 min-[820px]:p-10">
        <StorefrontMockup size="hero" />
      </div>
      <p className="m-0 mt-3">
        <MonoLabel>
          <Placeholder>{cs.mockupCaption}</Placeholder>
        </MonoLabel>
      </p>
    </>
  )
}

export default function TrailedCaseStudy() {
  useSeo(caseStudySeo('trailed'))

  return (
    <CaseStudyLayout next={cs.next}>
      <CaseStudyTitle
        eyebrow={cs.eyebrow}
        title={cs.title}
        subtitle={cs.subtitle}
        meta={cs.meta}
        titleSize="xl"
        actions={
          <>
            <ExternalButton href={project.links.live} variant="accent">
              {cs.actions.live}
            </ExternalButton>
            <ExternalButton href={project.links.repo} variant="outline">
              {cs.actions.repo}
            </ExternalButton>
          </>
        }
      />

      <Container className="mb-16 mt-14 min-[820px]:mb-24">
        <HeroVisual />
      </Container>

      <SplitSection label={cs.goal.label} heading={cs.goal.heading}>
        <Prose>{cs.goal.body}</Prose>
        <Prose>
          <CopyText value={cs.goal.note} />
        </Prose>
      </SplitSection>

      <FullSection label={cs.features.label} heading={cs.features.heading}>
        <ul className="m-0 grid list-none grid-cols-1 gap-px overflow-hidden rounded-card bg-line p-0 min-[600px]:grid-cols-2 min-[1000px]:grid-cols-3">
          {cs.features.cells.map((cell) => (
            <li
              key={cell.title}
              className={`flex min-h-[180px] flex-col p-6 ${cell.highlight ? 'on-dark bg-ink text-bg' : 'bg-bg text-ink'}`}
            >
              <MonoLabel tone={cell.highlight ? 'accent' : 'light'}>{cell.category}</MonoLabel>
              <h3 className="mb-0 mt-4 font-display text-[22px] font-medium leading-[1.15]">{cell.title}</h3>
              <p className="mb-0 mt-auto pt-6 text-[15px] leading-[1.5]">
                <CopyText value={cell.note} tone={cell.highlight ? 'dark' : 'light'} />
              </p>
            </li>
          ))}
        </ul>
      </FullSection>

      <FullSection
        label={cs.architecture.label}
        heading={cs.architecture.heading}
        tone="sand"
        aside={
          <p className="m-0">
            <Placeholder>{cs.architecture.verifyNote}</Placeholder>
          </p>
        }
      >
        <ArchitectureDiagram diagram={cs.architecture.diagram} />
      </FullSection>

      <FullSection label={cs.decisions.label} heading={cs.decisions.heading}>
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 min-[820px]:grid-cols-3">
          {cs.decisions.items.map((item, i) => (
            <article key={item.question} className="border-t-2 border-ink pt-6">
              <MonoLabel>Decision {String(i + 1).padStart(2, '0')}</MonoLabel>
              <h3 className="mb-0 mt-4 font-display text-[22px] font-medium leading-[1.2]">{item.question}</h3>
              <p className="mb-0 mt-4 text-[16px] leading-[1.6]">
                <CopyText value={item.answer} />
              </p>
            </article>
          ))}
        </div>
      </FullSection>

      <SplitSection label={cs.nextTime.label}>
        <p className="m-0 font-display text-[26px] font-medium italic leading-[1.2] min-[820px]:text-[32px]">
          <CopyText value={cs.nextTime.main} />
        </p>
        <p className="mb-0 mt-6 max-w-[680px] text-[18px] leading-[1.6]">
          <CopyText value={cs.nextTime.limits} />
        </p>
      </SplitSection>
    </CaseStudyLayout>
  )
}
