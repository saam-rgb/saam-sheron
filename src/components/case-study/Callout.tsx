import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export function Callout({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <div className="flex items-start gap-4 rounded-card border border-line bg-surface px-6 py-5">
      <Icon aria-hidden size={20} className="mt-0.5 shrink-0 text-ink" />
      <p className="m-0 text-[15px] leading-[1.6] text-ink">{children}</p>
    </div>
  )
}
