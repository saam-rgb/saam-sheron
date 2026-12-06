import { site } from '../../content/site'
import { Container, CopyText, ImagePlaceholder, MonoLabel } from '../ui'

export function About() {
  const { about } = site
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-line py-section-sm min-[820px]:py-[120px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-x-6 gap-y-10 min-[820px]:grid-cols-12">
          <div className="min-[820px]:col-span-4">
            <ImagePlaceholder caption={about.photoCaption} aspectRatio="1 / 1" />
          </div>
          <div className="min-[820px]:col-span-7 min-[820px]:col-start-6">
            <h2 id="about-heading" className="m-0">
              <MonoLabel>{about.label}</MonoLabel>
            </h2>
            <p className="mb-0 mt-5 font-display text-[28px] font-medium leading-[1.2] tracking-display min-[820px]:text-[38px]">
              {about.statement}
            </p>
            <p className="mb-0 mt-8 text-[17px] leading-[1.6] text-muted">
              <CopyText value={about.body} />
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
