import { site } from '@/lib/content'
import { Globe } from './globe'
import { LocalClock } from './local-clock'
import { Roll, ArrowOut, ArrowDown } from './btn-parts'

export function Hero() {
  return (
    <section
      id="top"
      data-hero
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-bg pt-[var(--header-h)] lg:h-[100svh] lg:min-h-[600px]"
    >
      <div className="wrap flex min-h-0 flex-1 flex-col">
        {/* status rail */}
        <div data-hero-rail data-hide className="label order-[-2] flex items-center justify-between border-b border-line py-3 text-muted lg:order-none lg:py-[min(0.75rem,1.4svh)]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span className="md:hidden">{site.availabilityShort}</span>
            <span className="hidden md:inline">{site.availability}</span>
          </span>
          {/* on phones the location lives in the menu */}
          <span className="hidden md:inline">{site.workMode}</span>
          <span title="Martins' local time (UTC+1)">
            <LocalClock /> UTC+1
          </span>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-6 py-6 lg:min-h-0 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] lg:gap-8 lg:py-[min(1.5rem,2.5svh)]">
          <div className="order-2 flex flex-col justify-end gap-6 lg:order-1 lg:col-span-4 lg:min-h-0 lg:gap-[min(1.5rem,2.5svh)] lg:pb-2">
            <p data-hero-copy data-hide className="max-w-[38ch] text-[1.0625rem] leading-relaxed text-muted lg:text-[clamp(0.95rem,2svh,1.125rem)]">
              I&rsquo;m <strong className="font-semibold text-fg">Martins Ngene</strong>, a senior full stack engineer. I build
              distributed backends, event-driven pipelines and AI automation in TypeScript, Go and Python, then make them
              observable enough to leave alone.
            </p>
            <div data-hero-cta data-hide className="flex flex-wrap gap-3">
              <a href={`mailto:${site.email}`} className="btn btn-ink">
                <Roll>Email me</Roll>
                <ArrowOut />
              </a>
              <a href="#work" className="btn btn-line">
                <Roll>See the work</Roll>
                <ArrowDown />
              </a>
            </div>
          </div>

          <div data-hero-globe data-hide className="relative order-1 aspect-square w-full lg:order-2 lg:col-span-8 lg:aspect-auto lg:h-full lg:min-h-0">
            <Globe />
            <p className="label pointer-events-none absolute right-0 bottom-0 hidden text-muted lg:block">Drag to rotate</p>
          </div>
        </div>

        <h1
          id="hero-title"
          data-hero-title
          className="display relative order-[-1] -mb-[0.06em] pt-5 pb-[clamp(0.75rem,2vw,1.5rem)] lg:order-none lg:pt-0 text-[clamp(2.5rem,10.5vw,12rem)] lg:text-[clamp(3rem,min(7.3vw,13.5svh),10rem)] lg:max-w-[10.6em] text-fg"
        >
          <span className="sr-only">Martins Ngene, senior full stack engineer: </span>
          <span data-split data-hide>
            Systems{' '}
          </span>
          <span
            data-hero-box
            data-hide
            aria-hidden="true"
            className="relative mr-[0.18em] inline-grid h-[0.66em] w-[0.78em] translate-y-[-0.02em] place-items-center rounded-[0.08em] bg-accent align-baseline"
          >
            <span className="cursor-blink block h-[0.42em] w-[0.16em] bg-black" />
          </span>
          <span data-split data-hide>
            that run without me.
          </span>
        </h1>
      </div>
    </section>
  )
}
