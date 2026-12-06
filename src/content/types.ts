/** Content the owner still has to write. Renders as italic "[text]" via <Placeholder>. */
export interface PlaceholderValue {
  placeholder: string
}

/** A string, a placeholder shape, or null (unknown). */
export type Copy = string | PlaceholderValue | null

export function isPlaceholder(value: Copy): value is PlaceholderValue | null {
  return value === null || typeof value === 'object'
}

/** Plain string for real copy, otherwise null (use for meta tags etc.). */
export function copyString(value: Copy): string | null {
  return typeof value === 'string' ? value : null
}
