import { useCallback, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import type { DiagramData, DiagramNode } from '../../content/caseStudy'
import { CopyText, MonoLabel } from '../ui'

interface EdgePath {
  planned: boolean
  key: string
  from: string
  to: string
  d: string
}

const OVER_LANE_Y = 10 // y of the lane used by edges that skip a column (inside the diagram's top padding)

export function ArchitectureDiagram({ diagram }: { diagram: DiagramData }) {
  const { columns, nodes, edges, ariaLabel } = diagram
  const uid = useId().replace(/:/g, '')
  const containerRef = useRef<HTMLDivElement>(null)
  const nodeRefs = useRef(new Map<string, HTMLElement>())
  const [paths, setPaths] = useState<EdgePath[]>([])
  const [active, setActive] = useState<string | null>(null)

  const plannedNames = nodes.filter((n) => n.status === 'planned').map((n) => n.name)
  const fullLabel = plannedNames.length > 0 ? `${ariaLabel} Not yet built: ${plannedNames.join(', ')}.` : ariaLabel
  const nodeById = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes])
  const columnOf = useMemo(() => {
    const map = new Map<string, number>()
    columns.forEach((ids, i) => ids.forEach((id) => map.set(id, i)))
    return map
  }, [columns])

  const measure = useCallback(() => {
    const container = containerRef.current
    if (!container) return
    const c = container.getBoundingClientRect()
    const next: EdgePath[] = []
    for (const edge of edges) {
      const fromEl = nodeRefs.current.get(edge.from)
      const toEl = nodeRefs.current.get(edge.to)
      if (!fromEl || !toEl) continue
      const a = fromEl.getBoundingClientRect()
      const b = toEl.getBoundingClientRect()
      const x1 = a.right - c.left
      const y1 = a.top + a.height / 2 - c.top
      const x2 = b.left - c.left
      const y2 = b.top + b.height / 2 - c.top
      const skips = Math.abs((columnOf.get(edge.to) ?? 0) - (columnOf.get(edge.from) ?? 0)) > 1
      const d = skips
        ? `M ${x1} ${y1} H ${x1 + 24} V ${OVER_LANE_Y} H ${x2 - 24} V ${y2} H ${x2}`
        : `M ${x1} ${y1} H ${(x1 + x2) / 2} V ${y2} H ${x2}`
      const planned = nodeById.get(edge.from)?.status === 'planned' || nodeById.get(edge.to)?.status === 'planned'
      next.push({ key: `${edge.from}-${edge.to}`, from: edge.from, to: edge.to, d, planned })
    }
    // Skip the re-render when the geometry hasn't changed (measure runs on mount, resize and font load).
    setPaths((prev) => (prev.length === next.length && prev.every((p, i) => p.d === next[i]?.d) ? prev : next))
  }, [edges, columnOf, nodeById])

  useLayoutEffect(() => {
    measure()
    const container = containerRef.current
    const observer = container ? new ResizeObserver(measure) : null
    if (container) observer?.observe(container)
    window.addEventListener('resize', measure)
    void document.fonts?.ready.then(measure)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  const isEdgeActive = (p: EdgePath) => active !== null && (p.from === active || p.to === active)
  const neighbours = useMemo(() => {
    const set = new Set<string>()
    if (active) {
      set.add(active)
      for (const e of edges) {
        if (e.from === active) set.add(e.to)
        if (e.to === active) set.add(e.from)
      }
    }
    return set
  }, [active, edges])

  const renderNode = (node: DiagramNode, columnIndex: number) => {
    const planned = node.status === 'planned'
    const dark = !planned && node.tone === 'dark'
    const isActive = active === node.id
    const dimmed = active !== null && !neighbours.has(node.id)
    const tipId = `${uid}-tip-${node.id}`
    return (
      <div
        key={node.id}
        ref={(el) => {
          if (el) nodeRefs.current.set(node.id, el)
          else nodeRefs.current.delete(node.id)
        }}
        tabIndex={0}
        aria-describedby={isActive ? tipId : undefined}
        onMouseEnter={() => setActive(node.id)}
        onMouseLeave={() => setActive((cur) => (cur === node.id ? null : cur))}
        onFocus={() => setActive(node.id)}
        onBlur={() => setActive((cur) => (cur === node.id ? null : cur))}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setActive(null)
        }}
        className={`relative rounded-card border-ink p-4 transition-opacity ${node.emphasis ? 'border-2' : 'border'} ${
          planned ? 'border-dashed bg-transparent text-ink' : dark ? 'on-dark bg-ink text-bg' : 'bg-surface-2 text-ink'
        } ${isActive ? 'ring-4 ring-accent' : ''} ${dimmed ? 'opacity-75' : ''}`}
      >
        <MonoLabel tone={dark ? 'accent' : dimmed ? 'ink' : 'light'}>{node.kind}</MonoLabel>
        <div className="mt-2 font-display text-[20px] font-medium leading-tight tracking-display">{node.name}
          {planned && <span className="sr-only"> (planned)</span>}
        </div>
        <div className={`mt-1 text-[13px] leading-snug ${dark ? 'text-muted-dark' : dimmed ? 'text-ink' : 'text-muted'}`}>
          <CopyText value={node.detail} tone={dark ? 'dark' : dimmed ? 'ink' : 'light'} />
        </div>
        {node.tags && (
          <ul className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0">
            {node.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-tag border border-line-strong px-1.5 py-0.5 font-mono text-[11px] leading-none text-ink"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
        {isActive && (
          <span
            id={tipId}
            role="tooltip"
            className={`absolute top-full z-20 mt-3 w-[240px] rounded-card bg-ink p-3 text-[13px] font-normal leading-[1.5] text-bg shadow-lg ${
              columnIndex === columns.length - 1 ? 'right-0' : 'left-0'
            }`}
          >
            {node.description}
          </span>
        )}
      </div>
    )
  }

  const arrowInk = `${uid}-arrow-ink`
  const arrowAccent = `${uid}-arrow-accent`

  return (
    <figure className="m-0">
      <div
        ref={containerRef}
        role="group"
        aria-label={fullLabel}
        className="relative grid grid-cols-1 gap-y-4 pt-8 min-[820px]:grid-cols-[1fr_60px_1fr_60px_1fr] min-[820px]:gap-y-0"
      >
        <svg aria-hidden className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible min-[820px]:block">
          <defs>
            <marker id={arrowInk} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" className="fill-ink" />
            </marker>
            <marker id={arrowAccent} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" className="fill-accent stroke-ink" strokeWidth="1.5" />
            </marker>
          </defs>
          {paths.map((p) => {
            const on = isEdgeActive(p)
            const dim = active !== null && !on
            return (
              <g key={p.key} className={dim ? 'opacity-30' : ''}>
                {on && <path d={p.d} fill="none" className="stroke-ink" strokeWidth="6" strokeLinejoin="round" />}
                <path
                  d={p.d}
                  fill="none"
                  className={on ? 'stroke-accent' : 'stroke-ink'}
                  strokeWidth={on ? 3 : 1.5}
                  strokeLinejoin="round"
                  strokeDasharray={p.planned ? '6 4' : undefined}
                  markerEnd={`url(#${on ? arrowAccent : arrowInk})`}
                />
              </g>
            )
          })}
        </svg>

        {columns.map((ids, i) => (
          <ColumnGroup key={i} showConnector={i < columns.length - 1}>
            {ids.map((id) => {
              const node = nodeById.get(id)
              return node ? renderNode(node, i) : null
            })}
          </ColumnGroup>
        ))}
      </div>
    </figure>
  )
}

/** One column of nodes, followed on mobile by a down arrow (on desktop the connector column is empty space). */
function ColumnGroup({ children, showConnector }: { children: React.ReactNode; showConnector: boolean }) {
  return (
    <>
      <div className="flex flex-col justify-center gap-6">{children}</div>
      {showConnector && (
        <div aria-hidden className="flex justify-center py-1 text-ink min-[820px]:hidden">
          <ArrowDown size={22} />
        </div>
      )}
      {showConnector && <div aria-hidden className="hidden min-[820px]:block" />}
    </>
  )
}
