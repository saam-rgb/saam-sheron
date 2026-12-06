import { lazy, Suspense, useEffect } from 'react'
import { LazyMotion } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { PageSkeleton } from './components/layout/PageSkeleton'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'

// The animation engine loads after first paint; components use the light `m` primitives until it arrives.
const loadMotionFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default)

// Case studies are only needed when visited, so they load as separate chunks.
const HealthcareCaseStudy = lazy(() => import('./pages/HealthcareCaseStudy'))
const TrailedCaseStudy = lazy(() => import('./pages/TrailedCaseStudy'))
const RestaurantCaseStudy = lazy(() => import('./pages/RestaurantCaseStudy'))

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <ScrollManager />
      <Suspense fallback={<PageSkeleton />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work/healthcare-platform" element={<HealthcareCaseStudy />} />
          <Route path="/work/trailed" element={<TrailedCaseStudy />} />
          <Route path="/work/restaurant-management-system" element={<RestaurantCaseStudy />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </LazyMotion>
  )
}
