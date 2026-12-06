import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Work } from '@/components/work'
import { Projects } from '@/components/projects'
import { Stack } from '@/components/stack'
import { Principles } from '@/components/principles'
import { SectionHead } from '@/components/section-head'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Work />
        <Projects />
        <Stack />
        <section
          id="principles"
          aria-labelledby="principles-title"
          className="bg-cyanotype-deep py-[clamp(5rem,12vw,10rem)]"
        >
          <div className="wrap">
            <SectionHead
              id="principles-title"
              command="man principles"
              title="How I make calls"
              lede="Five rules I keep coming back to, each with the code that taught it to me."
            />
            <div className="mt-14 md:mt-20">
              <Principles />
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  )
}
