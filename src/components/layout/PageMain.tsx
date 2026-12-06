import type { ReactNode } from 'react'
import { m } from 'motion/react'
import { useMotionPrefs } from '../../hooks/useMotionPrefs'

/**
 * The page's <main>. Fades in on route change (opacity and a 8px rise, 250ms). Enter-only: there is no
 * exit animation, so navigation is never delayed.
 */
export function PageMain({ children }: { children: ReactNode }) {
  const { reduced } = useMotionPrefs()
  return (
    <m.main
      id="content"
      tabIndex={-1}
      className="outline-none"
      initial={reduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      {children}
    </m.main>
  )
}
