import type { ReactNode } from 'react'
import type { NextProject } from '../../content/caseStudy'
import { Header, PageMain } from '../layout'
import { NextProjectBanner } from './NextProjectBanner'

export function CaseStudyLayout({
  next,
  banner,
  children,
}: {
  next: NextProject
  /** Rendered directly under the header, e.g. a status banner. */
  banner?: ReactNode
  children: ReactNode
}) {
  return (
    <>
      <Header variant="case-study" />
      {banner}
      <PageMain>{children}</PageMain>
      <footer>
        <NextProjectBanner {...next} />
      </footer>
    </>
  )
}
