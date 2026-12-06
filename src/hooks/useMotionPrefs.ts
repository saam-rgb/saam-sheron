import { useReducedMotion } from 'motion/react'

/**
 * Single gate for all JS-driven motion. Components render their final state, with no animation,
 * when `reduced` is true (the visitor's prefers-reduced-motion setting).
 */
export function useMotionPrefs() {
  const reduced = useReducedMotion() === true
  const canObserve = typeof IntersectionObserver !== 'undefined'
  return {
    reduced,
    /** Scroll reveals only run when motion is allowed and IntersectionObserver exists. Otherwise content just shows. */
    canReveal: !reduced && canObserve,
  }
}
