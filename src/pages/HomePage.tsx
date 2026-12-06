import { About } from '../components/home/About'
import { Approach } from '../components/home/Approach'
import { Contact } from '../components/home/Contact'
import { ExperienceCapabilities } from '../components/home/ExperienceCapabilities'
import { Hero } from '../components/home/Hero'
import { SelectedWork } from '../components/home/SelectedWork'
import { Header, PageMain } from '../components/layout'
import { homeSeo, personJsonLd } from '../content/seo'
import { useSeo } from '../hooks/useSeo'

export default function HomePage() {
  useSeo({ ...homeSeo, jsonLd: personJsonLd })
  return (
    <>
      <Header variant="home" />
      <PageMain>
        <Hero />
        <SelectedWork />
        <Approach />
        <ExperienceCapabilities />
        <About />
        <Contact />
      </PageMain>
    </>
  )
}
