import { MonoLabel } from './MonoLabel'

interface ImagePlaceholderProps {
  caption: string
  /** CSS aspect-ratio, e.g. "16 / 9" or 1.6 */
  aspectRatio?: string | number
  className?: string
}

export function ImagePlaceholder({ caption, aspectRatio = '16 / 9', className = '' }: ImagePlaceholderProps) {
  return (
    <div
      data-placeholder
      role="img"
      aria-label={`Image placeholder: ${caption}`}
      style={{ aspectRatio }}
      className={`relative w-full rounded-card border border-dashed border-line-strong bg-sand-2 ${className}`}
    >
      <MonoLabel className="absolute bottom-3 left-3">{caption}</MonoLabel>
    </div>
  )
}
