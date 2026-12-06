import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../../content/site'
import { copyString } from '../../content/types'
import { projects, type Project, type ProjectSlug } from '../../content/projects'
import { OrderBoardMockup, StorefrontMockup, WorklistMockup } from '../mockups'
import { Reveal } from '../motion/Reveal'
import { Container, CopyText, MonoLabel, Tag } from '../ui'

const mockups: Record<ProjectSlug, ReactNode> = {
  'healthcare-platform': <WorklistMockup />,
  trailed: <StorefrontMockup />,
  'restaurant-management-system': <OrderBoardMockup />,
}

function ProjectRow({ project, index, isLast }: { project: Project; index: number; isLast: boolean }) {
  const { card } = project
  const mockupFirst = index % 2 === 1
  const headingId = `project-${project.slug}`

  return (
    <Reveal>
    <article
      aria-labelledby={headingId}
      className={`project-row grid grid-cols-1 gap-x-6 gap-y-10 border-t border-ink py-12 min-[820px]:grid-cols-12 ${
        isLast ? 'border-b' : ''
      }`}
    >
      <div
        className={`flex flex-col min-[820px]:col-span-5 min-[820px]:row-start-1 ${
          mockupFirst ? 'min-[820px]:col-start-8' : 'min-[820px]:col-start-1'
        }`}
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <MonoLabel>{card.label}</MonoLabel>
          <Tag tone={card.tagTone}>{card.tag}</Tag>
        </div>
        <h3 id={headingId} className="m-0 font-display text-[32px] font-medium leading-[1.1] min-[820px]:text-[40px]">
          {project.title}
        </h3>
        <p className="mb-0 mt-4 text-[16px] leading-[1.6] text-muted">
          <CopyText value={project.summary} />
        </p>

        {card.items.style === 'list' ? (
          <ul className="m-0 mt-6 flex list-none flex-col gap-2 p-0">
            {card.items.values.map((item) => (
              <li key={item} className="flex gap-3 text-[16px] leading-[1.5]">
                <span aria-hidden className="font-mono text-muted">
                  →
                </span>
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <ul className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0">
            {card.items.values.map((item) => (
              <li key={item}>
                <Tag>{item}</Tag>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-10">
          <Link
            to={project.path}
            className="inline-flex min-h-touch items-center gap-2 font-display text-[17px] font-medium tracking-display text-ink"
          >
            {card.linkLabel}
            <span className="sr-only"> — {copyString(project.title)}</span>
            <ArrowRight aria-hidden size={18} className="link-arrow" />
          </Link>
        </div>
      </div>

      <div
        className={`min-[820px]:col-span-6 min-[820px]:row-start-1 ${
          mockupFirst ? 'min-[820px]:col-start-1' : 'min-[820px]:col-start-7'
        }`}
      >
        <div className="lift">{mockups[project.slug]}</div>
      </div>
    </article>
    </Reveal>
  )
}

export function SelectedWork() {
  const { work } = site
  return (
    <section id="work" aria-labelledby="work-heading" className="border-t border-line py-section-sm min-[820px]:pb-[120px] min-[820px]:pt-[120px]">
      <Container>
        <Reveal className="mb-14">
        <div className="grid grid-cols-1 items-end gap-x-6 gap-y-6 min-[820px]:grid-cols-12">
          <div className="min-[820px]:col-span-7">
            <MonoLabel>{work.label}</MonoLabel>
            <h2
              id="work-heading"
              className="mb-0 mt-4 font-display text-[36px] font-medium leading-[1.02] min-[820px]:text-[56px]"
            >
              {work.heading}
            </h2>
          </div>
          <p className="m-0 text-[16px] leading-[1.6] text-muted min-[820px]:col-span-4 min-[820px]:col-start-9">
            {work.intro}
          </p>
        </div>
        </Reveal>

        <div>
          {projects.map((project, i) => (
            <ProjectRow key={project.slug} project={project} index={i} isLast={i === projects.length - 1} />
          ))}
        </div>
      </Container>
    </section>
  )
}
