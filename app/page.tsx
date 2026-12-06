import { SiteHeader } from '@/components/site-header'
import { Preloader } from '@/components/preloader'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Pipeline } from '@/components/pipeline'
import { Stack } from '@/components/stack'
import { Work } from '@/components/work'
import { Projects } from '@/components/projects'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { MotionRoot } from '@/components/motion-root'
import { ButtonFX } from '@/components/button-fx'

export default function Page() {
  return (
    <>
      <Preloader />
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Pipeline />
        <Stack />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <MotionRoot />
      <ButtonFX />
    </>
  )
}
