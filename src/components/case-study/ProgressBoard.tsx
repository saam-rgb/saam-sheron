import { Check, Clock, Plus, type LucideIcon } from 'lucide-react'
import type { Feature, FeatureStatus } from '../../content/projects'
import { CopyText, MonoLabel, Placeholder } from '../ui'

interface Group {
  status: FeatureStatus
  title: string
  /** Placeholder shown when no feature has this status. */
  empty: string
}

const icons: Record<FeatureStatus, LucideIcon> = { built: Check, 'in-progress': Clock, planned: Plus }

const cardStyles: Record<FeatureStatus, string> = {
  built: 'rounded-card border-t-4 border-ink bg-surface-2',
  'in-progress': 'rounded-card border-t-4 border-warn bg-surface-2',
  planned: 'rounded-card border border-t-4 border-dashed border-line-strong bg-transparent',
}

interface ProgressBoardProps {
  heading: string
  caption: string
  groups: readonly Group[]
  features: Feature[]
}

/** Three-column status board. Features are grouped purely by their `status` field. */
export function ProgressBoard({ heading, caption, groups, features }: ProgressBoardProps) {
  return (
    <div className="rounded-mockup-lg bg-sand p-5 min-[820px]:p-10">
      <div className="flex flex-col gap-2 min-[820px]:flex-row min-[820px]:items-end min-[820px]:justify-between">
        <h2 className="m-0 font-display text-[26px] font-medium leading-[1.1] min-[820px]:text-[32px]">{heading}</h2>
        <MonoLabel>{caption}</MonoLabel>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 min-[820px]:grid-cols-3">
        {groups.map((group) => {
          const Icon = icons[group.status]
          const items = features.filter((f) => f.status === group.status)
          return (
            <section key={group.status} aria-labelledby={`board-${group.status}`} className={`p-5 ${cardStyles[group.status]}`}>
              <h3
                id={`board-${group.status}`}
                className="m-0 flex items-center gap-2 font-display text-[18px] font-medium tracking-display"
              >
                <Icon aria-hidden size={18} />
                {group.title}
              </h3>
              <ul className="m-0 mt-4 list-none p-0">
                {items.length > 0 ? (
                  items.map((feature, i) => (
                    <li key={i} className="border-b border-line py-3 text-[15px] leading-[1.4] last:border-b-0">
                      <CopyText value={feature.name} />
                    </li>
                  ))
                ) : (
                  <li className="py-3 text-[15px] leading-[1.4]">
                    <Placeholder>{group.empty}</Placeholder>
                  </li>
                )}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
