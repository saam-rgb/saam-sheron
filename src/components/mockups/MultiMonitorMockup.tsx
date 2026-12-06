import { SkeletonBar } from './SkeletonBar'

function Stand() {
  return <div aria-hidden className="mx-auto hidden h-[18px] w-[60px] bg-ink-3 min-[820px]:block" />
}

const rows = [
  { stat: true, bar: '70%', active: true },
  { stat: false, bar: '55%' },
  { stat: true, bar: '48%' },
  { stat: false, bar: '62%' },
]

function WorklistMonitor() {
  return (
    <div className="flex h-full flex-col gap-3 bg-ink-2 p-3.5">
      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
        <span className="text-muted-dark-2">MONITOR 1 · WORKLIST</span>
        <span className="text-accent">● 12 UNREAD</span>
      </div>
      <div className="flex gap-1.5 font-mono text-[10px]">
        <span className="rounded-tag bg-accent px-2 py-1 text-ink">All</span>
        <span className="rounded-tag border border-ink-3 px-2 py-1 text-muted-dark">STAT</span>
        <span className="rounded-tag border border-ink-3 px-2 py-1 text-muted-dark">Mine</span>
      </div>
      <div className="flex flex-col gap-1">
        {rows.map((row, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 rounded-button border px-2 py-1.5 ${
              row.active ? 'border-accent bg-ink' : 'border-transparent'
            }`}
          >
            <span
              className={`w-11 shrink-0 rounded-chip px-1 py-0.5 text-center font-mono text-[9px] leading-none ${
                row.stat ? 'bg-warn text-ink' : 'border border-ink-4 text-muted-dark'
              }`}
            >
              {row.stat ? 'STAT' : 'ROUTINE'}
            </span>
            <SkeletonBar width={row.bar} tone="dark" />
          </div>
        ))}
      </div>
    </div>
  )
}

function ViewerMonitor() {
  return (
    <div className="flex h-full min-h-[200px] flex-col gap-3 bg-viewer p-3.5 min-[820px]:min-h-0">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="text-muted-dark-2">MONITOR 2 · VIEWER</span>
        <span className="text-muted-dark-2">1 × 2</span>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-2">
        <div className="min-h-[60px] rounded-chip border border-accent bg-[radial-gradient(circle_at_50%_45%,theme(colors.muted-dark-2)_0%,theme(colors.ink-4)_35%,theme(colors.viewer)_75%)]" />
        <div className="min-h-[60px] rounded-chip border border-ink-3 bg-[radial-gradient(circle_at_42%_55%,theme(colors.ink-4)_0%,theme(colors.ink-3)_35%,theme(colors.viewer)_75%)]" />
      </div>
    </div>
  )
}

function Monitor({ children }: { children: React.ReactNode }) {
  return (
    <div>
      {/* 16/10 on desktop; on mobile the monitors stack and size to their content so nothing clips. */}
      <div className="overflow-hidden rounded-card border border-ink-3 min-[820px]:aspect-[16/10]">
        {children}
      </div>
      <Stand />
    </div>
  )
}

export function MultiMonitorMockup() {
  return (
    <div
      role="img"
      aria-label="Recreated, simplified mockup of a two-monitor radiology workstation with a worklist on one screen and an image viewer on the other"
      className="w-full rounded-mockup-lg bg-ink px-5 pb-6 pt-8 min-[820px]:px-10 min-[820px]:pb-8 min-[820px]:pt-12"
    >
      <div aria-hidden>
        <div className="grid grid-cols-1 gap-5 min-[820px]:grid-cols-2">
          <Monitor>
            <WorklistMonitor />
          </Monitor>
          <Monitor>
            <ViewerMonitor />
          </Monitor>
        </div>
        <p className="m-0 mt-6 text-center font-mono text-[11px] text-muted-dark-2">
          RECREATED, SIMPLIFIED MOCKUP · NO PROPRIETARY UI, CODE OR PATIENT DATA
        </p>
      </div>
    </div>
  )
}
