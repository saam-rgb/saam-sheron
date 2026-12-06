import { capabilities } from '../../content/capabilities'
import { experience } from '../../content/experience'
import { site } from '../../content/site'
import { Reveal } from '../motion/Reveal'
import { Container, CopyText, MonoLabel, Placeholder, Tag } from '../ui'

export function ExperienceCapabilities() {
  const { experienceSection: exp, capabilitiesSection: cap } = site
  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-section-sm min-[820px]:py-[120px]">
      <Container>
        <div className="grid grid-cols-1 gap-x-6 gap-y-16 min-[820px]:grid-cols-12">
          <div className="min-[820px]:col-span-7">
            <Reveal>
            <MonoLabel>{exp.label}</MonoLabel>
            <h2
              id="experience-heading"
              className="mb-0 mt-4 font-display text-[36px] font-medium leading-[1.05] min-[820px]:text-[48px]"
            >
              {exp.heading}
            </h2>
            </Reveal>

            <ol className="m-0 mt-12 list-none border-t border-ink p-0">
              {experience.map((entry) => (
                <li
                  key={`${entry.dates}-${entry.role}`}
                  className="grid grid-cols-1 gap-2 border-b border-line py-7 min-[820px]:grid-cols-[200px_1fr] min-[820px]:gap-6"
                >
                  <MonoLabel>{entry.dates}</MonoLabel>
                  <div>
                    <div className="font-display text-[20px] font-medium leading-snug tracking-display min-[820px]:text-[24px]">
                      {entry.role}
                    </div>
                    <div className="mt-1 text-[15px] text-muted">
                      <CopyText value={entry.org} />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            <p className="m-0 mt-6">
              <MonoLabel>
                <Placeholder>{exp.verifyNote}</Placeholder>
              </MonoLabel>
            </p>
          </div>

          <div id="capabilities" className="min-[820px]:col-span-4 min-[820px]:col-start-9">
            <Reveal>
            <MonoLabel>{cap.label}</MonoLabel>
            <h2 className="mb-0 mt-4 font-display text-[36px] font-medium leading-[1.05] min-[820px]:text-[48px]">
              {cap.heading}
            </h2>
            </Reveal>

            <div className="mt-12 border-t border-ink">
              {capabilities.map((group) => (
                <div key={group.label} className="border-b border-line py-5">
                  <MonoLabel>{group.label}</MonoLabel>
                  <ul className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0">
                    {group.tools.map((tool) => (
                      <li key={tool}>
                        <Tag>{tool}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
