export type MockupSize = 'card' | 'hero'

export interface MockupProps {
  /** "card" (6/5, used on the homepage) or "hero" (larger, for case-study pages). */
  size?: MockupSize
}
