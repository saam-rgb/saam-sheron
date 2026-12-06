import { site } from '../../content/site'
import { Reveal } from '../motion/Reveal'
import { Container, MonoLabel } from '../ui'

export function Approach() {
  const { approach } = site
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="on-dark mt-20 bg-ink py-section-sm text-bg min-[820px]:py-[120px]"
    >
      <Container>
        <Reveal>
        <MonoLabel tone="accent">{approach.label}</MonoLabel>
        <h2
          id="approach-heading"
          className="mb-0 mt-4 max-w-[760px] font-display text-[36px] font-medium leading-[1.02] min-[820px]:text-[56px]"
        >
          {approach.heading}
        </h2>
        </Reveal>

        <ol className="m-0 mt-14 grid list-none grid-cols-1 border-t border-ink-3 p-0 min-[820px]:mt-20 min-[820px]:grid-cols-4">
          {approach.principles.map((item, i) => (
            <li
              key={item.title}
              className="border-b border-ink-3 py-8 last:border-b-0 min-[820px]:border-b-0 min-[820px]:border-r min-[820px]:px-8 min-[820px]:py-10 min-[820px]:first:pl-0 min-[820px]:last:border-r-0 min-[820px]:last:pr-0"
            >
              <div aria-hidden className="mb-10 font-display text-[64px] font-medium leading-none tracking-display text-accent">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="m-0 font-display text-[22px] font-medium leading-snug">{item.title}</h3>
              <p className="mb-0 mt-3 text-[15px] leading-[1.6] text-muted-dark">{item.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
