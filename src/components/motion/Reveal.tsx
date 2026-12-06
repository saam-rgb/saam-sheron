import type { ReactNode } from 'react'
import { m } from 'motion/react'
import { useMotionPrefs } from '../../hooks/useMotionPrefs'

/**
 * Fades a block up once, when 15% of it is visible. Use for section headers and project rows only,
 * never for individual paragraphs. Renders plainly (fully visible) under reduced motion or without
 * IntersectionObserver. Only opacity and transform change, so there is no layout shift.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const { canReveal } = useMotionPrefs()
  if (!canReveal) return <div className={className}>{children}</div>
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {children}
    </m.div>
  )
}
