import { ArrowUpRight } from 'lucide-react'
import {
  ArchitectureDiagram,
  CaseStudyLayout,
  CaseStudyTitle,
  DarkSection,
  FullSection,
  Prose,
  ProgressBoard,
  SplitSection,
  StateStepper,
  StatusBanner,
} from '../components/case-study'
import { Container, CopyText, MonoLabel, Placeholder } from '../components/ui'
import { getProject, projectStatusLabel } from '../content/projects'
import { restaurantCaseStudy as cs } from '../content/restaurant'
import { caseStudySeo } from '../content/seo'
import { useSeo } from '../hooks/useSeo'

const project = getProject('restaurant-management-system')

function Legend() {
  return (
    <ul className="m-0 flex list-none gap-5 p-0">
      <li className="flex items-center gap-2">
        <span aria-hidden className="h-4 w-7 rounded-tag border border-ink bg-surface-2" />
        <MonoLabel>{cs.architecture.legend.built}</MonoLabel>
      </li>
      <li className="flex items-center gap-2">
        <span aria-hidden className="h-4 w-7 rounded-tag border border-dashed border-ink bg-transparent" />
        <MonoLabel>{cs.architecture.legend.planned}</MonoLabel>
      </li>
    </ul>
  )
}

export default function RestaurantCaseStudy() {
  useSeo(caseStudySeo('restaurant-management-system'))

  const meta = [{ label: 'Status', value: projectStatusLabel[project.status] }, ...cs.meta]
  const repo = project.links.repo

  return (
    <CaseStudyLayout
      next={cs.next}
      banner={
        project.status === 'in-development' ? (
          <StatusBanner lead={cs.banner.lead} text={cs.banner.text} lastUpdated={project.lastUpdated} />
        ) : null
      }
    >
      <CaseStudyTitle eyebrow={cs.eyebrow} title={cs.title} subtitle={cs.subtitle} meta={meta} />

      <Container className="mb-16 mt-14 min-[820px]:mb-24">
        <ProgressBoard
          heading={cs.board.heading}
          caption={cs.board.caption}
          groups={cs.board.groups}
          features={project.features}
        />
      </Container>

      <SplitSection label={cs.problem.label} heading={cs.problem.heading}>
        <Prose>{cs.problem.body}</Prose>
        <Prose>
          <CopyText value={cs.problem.note} />
        </Prose>
      </SplitSection>

      <DarkSection
        label={cs.workflow.label}
        heading={cs.workflow.heading}
        intro={<Placeholder tone="dark">{cs.workflow.note.placeholder}</Placeholder>}
      >
        <StateStepper states={cs.workflow.states} label={cs.workflow.listLabel} />

        <div className="mt-12 border-t border-ink-3 pt-8">
          <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-8 p-0 min-[820px]:grid-cols-3">
            {cs.workflow.edgeCases.map((text) => (
              <li key={text}>
                <MonoLabel tone="dark">{cs.workflow.edgeCasesLabel}</MonoLabel>
                <p className="mb-0 mt-3 text-[16px] leading-[1.5] text-bg">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mb-0 mt-8 text-[15px] leading-[1.5]">
            <CopyText value={cs.workflow.edgeCasesNote} tone="dark" />
          </p>
        </div>
      </DarkSection>

      <FullSection label={cs.architecture.label} heading={cs.architecture.heading} aside={<Legend />}>
        <ArchitectureDiagram diagram={cs.architecture.diagram} />
        <p className="mb-0 mt-10 max-w-[680px] text-[16px] leading-[1.6]">
          <CopyText value={cs.architecture.note} />
        </p>
      </FullSection>

      <SplitSection label={cs.buildLog.label} heading={cs.buildLog.heading}>
        <ol aria-label={cs.buildLog.listLabel} className="m-0 mt-10 list-none border-t border-ink p-0">
          {cs.buildLog.entries.map((item, i) => (
            <li
              key={i}
              className="grid grid-cols-1 gap-2 border-b border-line py-[22px] min-[820px]:grid-cols-[140px_1fr] min-[820px]:gap-6"
            >
              <MonoLabel>
                <CopyText value={item.date} />
              </MonoLabel>
              <p className="m-0 text-[16px] leading-[1.6]">
                <CopyText value={item.entry} />
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-8">
          {repo ? (
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-touch items-center gap-2 font-display text-[17px] font-medium tracking-display"
            >
              {cs.buildLog.repoLink}
              <ArrowUpRight aria-hidden size={18} />
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          ) : (
            <button
              type="button"
              aria-disabled="true"
              onClick={(e) => e.preventDefault()}
              className="inline-flex min-h-touch cursor-not-allowed items-center gap-2 font-display text-[17px] font-medium tracking-display opacity-50"
            >
              {cs.buildLog.repoLink}
              <ArrowUpRight aria-hidden size={18} />
              <span className="sr-only"> (link not available yet)</span>
            </button>
          )}
        </div>
      </SplitSection>
    </CaseStudyLayout>
  )
}
