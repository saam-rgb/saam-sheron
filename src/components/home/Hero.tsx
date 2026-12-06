import { useEffect, useState } from 'react'
import { ArrowDown, Download } from 'lucide-react'
import { m } from 'motion/react'
import { site } from '../../content/site'
import { useMotionPrefs } from '../../hooks/useMotionPrefs'
import { Button, Container, CopyText, ImagePlaceholder, MonoLabel } from '../ui'

const HIGHLIGHT =
  'whitespace-nowrap bg-[linear-gradient(transparent_62%,theme(colors.accent)_62%)] bg-left bg-no-repeat px-1'

/** The highlighter stroke draws in left to right once the heading font has loaded. */
function Highlight({ children }: { children: string }) {
  const { reduced } = useMotionPrefs()
  const [fontReady, setFontReady] = useState(false)

  useEffect(() => {
    let alive = true
    const ready = () => alive && setFontReady(true)
    if (!document.fonts) ready()
    else void document.fonts.load('500 48px "Instrument Sans"').then(ready, ready)
    return () => {
      alive = false
    }
  }, [])

  if (reduced) {
    return (
      <span className={HIGHLIGHT} style={{ backgroundSize: '100% 100%' }}>
        {children}
      </span>
    )
  }
  return (
    <m.span
      className={HIGHLIGHT}
      initial={{ backgroundSize: '0% 100%' }}
      animate={{ backgroundSize: fontReady ? '100% 100%' : '0% 100%' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </m.span>
  )
}

function Portrait() {
  const { image, caption, figcaption } = site.hero.portrait
  return (
    <figure className="m-0">
      {image ? (
        <picture>
          {image.webpSrcSet && <source type="image/webp" srcSet={image.webpSrcSet} sizes="(min-width: 820px) 480px, 100vw" />}
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-auto w-full rounded-card"
            style={{ aspectRatio: '4 / 5', objectFit: 'cover' }}
          />
        </picture>
      ) : (
        <ImagePlaceholder caption={caption} aspectRatio="4 / 5" />
      )}
      <figcaption className="mt-3">
        <MonoLabel>{figcaption}</MonoLabel>
      </figcaption>
    </figure>
  )
}

export function Hero() {
  const { hero } = site
  return (
    <section id="top" className="pb-12 pt-12 min-[820px]:pb-[72px] min-[820px]:pt-[88px]">
      <Container>
        <div className="grid grid-cols-1 items-end gap-x-6 gap-y-8 min-[820px]:grid-cols-12">
          <div className="min-[820px]:col-span-8">
            <div className="mb-6 flex items-center gap-3">
              <span aria-hidden className="ml-[3px] h-2 w-2 shrink-0 rounded-full bg-accent ring-[3px] ring-ink" />
              <MonoLabel>{hero.eyebrow}</MonoLabel>
            </div>
            <h1 className="m-0 font-display text-[48px] font-medium leading-[0.98] min-[820px]:text-[92px]">
              {hero.headline.before}
              <Highlight>{hero.headline.highlight}</Highlight>
              {hero.headline.after}
            </h1>
          </div>
          <div className="min-[820px]:col-span-4">
            <p className="m-0 text-[18px] leading-[1.6] text-muted">{hero.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="accent" href={hero.primaryCta.href} icon={ArrowDown}>
                {hero.primaryCta.label}
              </Button>
              <Button variant="outline" href={hero.secondaryCta.href} icon={Download} download>
                {hero.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 min-[820px]:mt-[72px] min-[820px]:grid-cols-12">
          <div className="min-[820px]:col-span-5">
            <Portrait />
          </div>
          <dl className="m-0 border-t border-ink min-[820px]:col-span-6 min-[820px]:col-start-7 min-[820px]:self-end">
            {hero.facts.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-1 gap-1 border-b border-line py-[22px] min-[820px]:grid-cols-[160px_1fr] min-[820px]:gap-0"
              >
                <dt>
                  <MonoLabel>{fact.label}</MonoLabel>
                </dt>
                <dd className="m-0 font-display text-[22px] leading-snug tracking-display">
                  <CopyText value={fact.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  )
}
