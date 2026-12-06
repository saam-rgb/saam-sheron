import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { OrderState } from '../../content/restaurant'
import { MonoLabel } from '../ui'

const tone = {
  default: { border: 'border-ink-4', number: 'text-muted-dark-2' },
  warn: { border: 'border-warn', number: 'text-warn' },
  accent: { border: 'border-accent', number: 'text-accent' },
} as const

/**
 * The order states as a row of cards, with an optional "current order" marker the visitor can move with the
 * buttons. No autoplay; changes are announced politely and there is no motion to reduce.
 */
export function StateStepper({ states, label }: { states: OrderState[]; label: string }) {
  const [current, setCurrent] = useState(0)
  const active = states[current]

  const buttonClass =
    'inline-flex min-h-touch items-center gap-1 rounded-button border border-ink-3 px-4 font-display text-[14px] font-medium text-bg enabled:hover:border-ink-4 disabled:opacity-40'

  return (
    <div>
      <ol aria-label={label} className="m-0 grid list-none grid-cols-2 gap-3 p-0 min-[820px]:grid-cols-6">
        {states.map((state, i) => {
          const t = tone[state.tone]
          const isCurrent = i === current
          return (
            <li
              key={state.name}
              aria-current={isCurrent ? 'step' : undefined}
              className={`rounded-card border p-[18px] transition-colors ${t.border} ${isCurrent ? 'bg-ink-2' : ''}`}
            >
              <div className={`font-mono text-[12px] tracking-label ${t.number}`}>{String(i + 1).padStart(2, '0')}</div>
              <div className="mt-3 font-display text-[18px] font-medium leading-tight tracking-display">{state.name}</div>
              {isCurrent && (
                <div className="mt-3">
                  <MonoLabel tone="dark">Current order</MonoLabel>
                </div>
              )}
            </li>
          )
        })}
      </ol>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" className={buttonClass} disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>
          <ChevronLeft aria-hidden size={16} />
          Previous state
        </button>
        <button
          type="button"
          className={buttonClass}
          disabled={current === states.length - 1}
          onClick={() => setCurrent((c) => c + 1)}
        >
          Next state
          <ChevronRight aria-hidden size={16} />
        </button>
        <span role="status" aria-live="polite" className="sr-only">
          {active ? `Current order: ${active.name}, step ${current + 1} of ${states.length}.` : ''}
        </span>
      </div>
    </div>
  )
}
