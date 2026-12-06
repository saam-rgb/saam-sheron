import { SkeletonBar } from './SkeletonBar'
import type { MockupProps } from './types'

// Spec grid is 70px / 1fr / 70px / 80px; it tightens under 480px so the STUDY column keeps room.
const GRID =
  'grid grid-cols-[64px_1fr_52px_56px] items-center gap-x-2 min-[480px]:grid-cols-[70px_1fr_70px_80px] min-[480px]:gap-x-3'

type Priority = 'STAT' | 'ROUTINE'
const rows: { priority: Priority; bar: string; modality: string; status: string; statusClass: string; active?: boolean }[] = [
  { priority: 'STAT', bar: '70%', modality: 'CT', status: 'Reading', statusClass: 'text-accent', active: true },
  { priority: 'ROUTINE', bar: '55%', modality: 'MR', status: 'Pending', statusClass: 'text-muted-dark-2' },
  { priority: 'ROUTINE', bar: '62%', modality: 'XR', status: 'Pending', statusClass: 'text-muted-dark-2' },
  { priority: 'STAT', bar: '48%', modality: 'CT', status: 'Pending', statusClass: 'text-muted-dark-2' },
  { priority: 'ROUTINE', bar: '66%', modality: 'US', status: 'Signed', statusClass: 'text-muted-dark' },
]

function PriorityChip({ priority }: { priority: Priority }) {
  return priority === 'STAT' ? (
    <span className="inline-block justify-self-start rounded-chip bg-warn px-1.5 py-0.5 font-mono text-[10px] leading-none text-ink">STAT</span>
  ) : (
    <span className="inline-block justify-self-start rounded-chip border border-ink-4 px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted-dark">
      ROUTINE
    </span>
  )
}

export function WorklistMockup({ size = 'card' }: MockupProps) {
  const hero = size === 'hero'
  return (
    <div
      role="img"
      aria-label="Recreated mockup of a radiology worklist with priority chips and placeholder rows"
      style={hero ? undefined : { aspectRatio: '6 / 5' }}
      className={`flex w-full flex-col rounded-mockup bg-ink text-bg ${hero ? 'p-7' : 'p-[18px]'}`}
    >
      <div aria-hidden className="flex flex-1 flex-col">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-2.5 w-2.5 rounded-full bg-ink-3" />
            ))}
          </div>
          <span className="font-mono text-[11px] text-muted-dark-2">WORKLIST</span>
          <span className="ml-auto font-mono text-[11px] text-accent">● MONITOR 1 OF 2</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px]">
          <span className="rounded-tag bg-accent px-2 py-1 text-ink">All</span>
          <span className="rounded-tag border border-ink-3 px-2 py-1 text-muted-dark">Urgent</span>
          <span className="rounded-tag border border-ink-3 px-2 py-1 text-muted-dark">Assigned to me</span>
        </div>

        <div className={`${GRID} mt-4 border-b border-ink-3 px-2.5 pb-2 font-mono text-[10px] text-muted-dark-2`}>
          <span>PRIORITY</span>
          <span>STUDY</span>
          <span>MODALITY</span>
          <span>STATUS</span>
        </div>

        <div className="mt-1 flex flex-col">
          {rows.map((row, i) => (
            <div
              key={i}
              className={`${GRID} rounded-button border p-2.5 ${
                row.active ? 'border-accent bg-ink-2' : 'border-transparent'
              }`}
            >
              <PriorityChip priority={row.priority} />
              <SkeletonBar width={row.bar} tone="dark" />
              <span className="font-mono text-[11px] text-muted-dark">{row.modality}</span>
              <span className={`font-mono text-[11px] ${row.statusClass}`}>{row.status}</span>
            </div>
          ))}
        </div>

        <p className="m-0 mt-auto pt-4 font-mono text-[10px] text-muted-dark-2">RECREATED MOCKUP · NO REAL OR PATIENT DATA</p>
      </div>
    </div>
  )
}
