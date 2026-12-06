import { SkeletonBar } from './SkeletonBar'
import type { MockupProps } from './types'

type Variant = 'new' | 'preparing' | 'ready'

const ticketStyles: Record<Variant, string> = {
  new: 'border-ink bg-surface-2 text-ink',
  preparing: 'border-warn bg-surface-2 text-ink',
  ready: 'border-accent bg-ink text-bg',
}

function Ticket({ title, bars, variant }: { title: string; bars: number; variant: Variant }) {
  return (
    <div className={`flex flex-col gap-1.5 rounded-button border-t-[3px] p-2.5 ${ticketStyles[variant]}`}>
      <span className="font-display text-[13px] font-semibold tracking-display">{title}</span>
      {Array.from({ length: bars }, (_, i) => (
        <SkeletonBar key={i} tone={variant === 'ready' ? 'dark' : 'light'} height={6} width={`${[85, 60, 72][i % 3]}%`} />
      ))}
    </div>
  )
}

function Column({ header, children }: { header: string; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-2.5">
      <span className="font-mono text-[10px] text-muted">{header}</span>
      {children}
    </div>
  )
}

export function OrderBoardMockup({ size = 'card' }: MockupProps) {
  const hero = size === 'hero'
  return (
    <div
      role="img"
      aria-label="Concept mockup of a restaurant order board with new, preparing and ready columns"
      style={hero ? undefined : { aspectRatio: '6 / 5' }}
      className={`flex w-full flex-col rounded-mockup bg-sand ${hero ? 'p-7' : 'p-[18px]'}`}
    >
      <div aria-hidden className="flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-ink">ORDERS · SERVICE</span>
          <span className="rounded-tag border border-dashed border-line-strong px-1.5 py-1 font-mono text-[10px] leading-none text-muted">
            CONCEPT · WIP
          </span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          <Column header="NEW">
            <Ticket title="Table 4" bars={2} variant="new" />
            <Ticket title="Takeaway" bars={1} variant="new" />
          </Column>
          <Column header="PREPARING">
            <Ticket title="Table 2" bars={3} variant="preparing" />
          </Column>
          <Column header="READY">
            <Ticket title="Table 7" bars={1} variant="ready" />
          </Column>
        </div>
      </div>
    </div>
  )
}
