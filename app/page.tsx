import { SiteHeader } from '@/components/site-header'
import { Preloader } from '@/components/preloader'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Pipeline } from '@/components/pipeline'
import { Stack } from '@/components/stack'
import { Work } from '@/components/work'
import { Projects } from '@/components/projects'
import { Principles } from '@/components/principles'
import { SectionTitle } from '@/components/section-title'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { MotionRoot } from '@/components/motion-root'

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
        <section id="principles" aria-labelledby="principles-title" className="bg-bg py-[clamp(5rem,11vw,10rem)]">
          <div className="wrap">
            <SectionTitle
              id="principles-title"
              command="man principles"
              title="How I make calls"
              lede="Five rules I keep coming back to, each with the code that taught it to me."
            />
            <div className="mt-[clamp(3rem,6vw,5rem)]">
              <Principles />
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
      <MotionRoot />
    </>
  )
}
