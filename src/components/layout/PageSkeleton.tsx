import { Container } from '../ui'
import { Header } from './Header'

/** Minimal fallback while a lazy route loads: the real header plus a few quiet blocks. No animation. */
export function PageSkeleton() {
  return (
    <>
      <Header variant="case-study" />
      <main aria-busy="true" aria-label="Loading">
        <Container className="pt-20">
          <div aria-hidden className="h-3 w-48 rounded-bar bg-sand-2" />
          <div aria-hidden className="mt-6 h-16 w-3/4 rounded-card bg-sand-2" />
          <div aria-hidden className="mt-6 h-5 w-1/2 rounded-bar bg-sand-2" />
          <div aria-hidden className="mt-20 h-64 w-full rounded-mockup-lg bg-sand" />
        </Container>
      </main>
    </>
  )
}
