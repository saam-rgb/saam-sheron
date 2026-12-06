import { SkeletonBar } from './SkeletonBar'
import type { MockupProps } from './types'

const fills = ['bg-sand-2', 'bg-mock-green', 'bg-mock-stone', 'bg-mock-paper']

function ProductCard({ fill }: { fill: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className={`rounded-button ${fill}`} style={{ aspectRatio: '4 / 3' }} />
      <SkeletonBar tone="ink" height={6} width="75%" />
      <SkeletonBar tone="light" height={6} width="40%" />
    </div>
  )
}

function CartPanel() {
  return (
    <div className="flex flex-col rounded-card bg-ink p-3.5 text-bg">
      <span className="font-mono text-[10px] text-muted-dark-2">CART · 2 ITEMS</span>
      <div className="mt-3 flex flex-col gap-2.5">
        {[0, 1].map((i) => (
          <div key={i} className="flex items-center gap-2.5">
            <span className="h-7 w-7 shrink-0 rounded-chip bg-ink-4" />
            <div className="flex flex-1 flex-col gap-1.5">
              <SkeletonBar tone="dark" height={6} width={i === 0 ? '80%' : '60%'} />
              <SkeletonBar tone="dark" height={6} width="35%" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto flex flex-col gap-2 pt-4">
        <div className="whitespace-nowrap rounded-chip border border-accent px-1.5 py-1.5 font-mono text-[10px] tracking-[-0.03em] text-accent">◉ CASH ON DELIVERY</div>
        <div className="rounded-button bg-accent py-2 text-center font-display text-[12px] font-semibold text-ink">Place order</div>
      </div>
    </div>
  )
}

export function StorefrontMockup({ size = 'card' }: MockupProps) {
  const hero = size === 'hero'
  const products = hero ? 6 : 4
  return (
    <div
      role="img"
      aria-label="Recreated mockup of the Trailed storefront with a product grid and a cart showing cash on delivery"
      style={hero ? undefined : { aspectRatio: '6 / 5' }}
      className={`w-full rounded-mockup border border-line bg-surface-2 ${hero ? 'p-6' : 'p-[18px]'}`}
    >
      <div
        aria-hidden
        className={`grid h-full grid-cols-1 gap-3.5 ${
          hero ? 'min-[820px]:grid-cols-[1fr_300px]' : 'grid-cols-[1fr_150px]'
        }`}
      >
        <div className="flex min-w-0 flex-col gap-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[16px] font-bold tracking-display text-ink">trailed</span>
            <span className="h-[26px] w-[120px] min-w-0 shrink rounded-full border border-line-strong" />
          </div>

          {hero && (
            <>
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-ink">
                {['New', 'Footwear', 'Packs', 'Apparel'].map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                <span className="rounded-tag bg-ink px-2 py-1 text-bg">All</span>
                <span className="rounded-tag border border-line px-2 py-1 text-muted">Under [price]</span>
                <span className="rounded-tag border border-line px-2 py-1 text-muted">In stock</span>
              </div>
            </>
          )}

          <div className={`grid gap-3 ${hero ? 'grid-cols-2 min-[820px]:grid-cols-3' : 'grid-cols-2'}`}>
            {Array.from({ length: products }, (_, i) => (
              <ProductCard key={i} fill={fills[i % fills.length] ?? 'bg-sand-2'} />
            ))}
          </div>
        </div>
        <CartPanel />
      </div>
    </div>
  )
}
