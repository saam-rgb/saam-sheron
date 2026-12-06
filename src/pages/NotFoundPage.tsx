import { Header, PageMain, SiteFooter } from '../components/layout'
import { Button, Container, MonoLabel } from '../components/ui'
import { notFoundSeo } from '../content/seo'
import { useSeo } from '../hooks/useSeo'

export default function NotFoundPage() {
  useSeo(notFoundSeo)
  return (
    <>
      <Header variant="case-study" />
      <PageMain>
        <Container className="py-section-sm min-[820px]:py-section-lg">
          <MonoLabel>Error 404</MonoLabel>
          <h1 className="mb-0 mt-5 font-display text-[48px] font-medium leading-[1.02] min-[820px]:text-[84px]">
            This page doesn't exist.
          </h1>
          <p className="mb-0 mt-6 text-[18px] text-muted">It may have moved, or the link may be wrong.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button variant="accent" href="/">
              Back to homepage
            </Button>
            <Button variant="outline" href="/#work">
              See selected work
            </Button>
          </div>
        </Container>
      </PageMain>
      <SiteFooter />
    </>
  )
}
