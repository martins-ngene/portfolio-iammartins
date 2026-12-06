import { site } from '@/lib/content'
import { Globe } from './globe'
import { LocalClock } from './local-clock'

export function Hero() {
  return (
    <section
      id="top"
      data-hero
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-bg pt-[var(--header-h)]"
    >
      <div className="wrap flex flex-1 flex-col">
        {/* status rail */}
        <div data-hero-rail data-hide className="label order-[-2] flex lg:order-none items-center justify-between border-b border-line py-3 text-muted">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {site.availability}
          </span>
          <span className="hidden sm:inline">Nigeria, UTC+1</span>
          <span>
            Local <LocalClock />
          </span>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-6 py-6 lg:grid-cols-12 lg:gap-8">
          <div className="order-2 flex flex-col justify-end gap-6 lg:order-1 lg:col-span-4 lg:pb-4">
            <p data-hero-copy data-hide className="max-w-[38ch] text-[1.0625rem] leading-relaxed text-muted lg:text-[1.125rem]">
              I&rsquo;m <strong className="font-semibold text-fg">Martins Ngene</strong>, a senior full stack engineer. I build
              distributed backends, event-driven pipelines and AI automation in TypeScript, Go and Python, then make them
              observable enough to leave alone.
            </p>
            <div data-hero-cta data-hide className="flex flex-wrap gap-3">
              <a href={`mailto:${site.email}`} className="btn btn-ink">
                Email me
              </a>
              <a href="#work" className="btn btn-line">
                See the work
              </a>
            </div>
          </div>

          <div data-hero-globe data-hide className="relative order-1 aspect-square w-full lg:order-2 lg:col-span-8 lg:aspect-auto lg:min-h-[56vh]">
            <Globe />
            <p className="label pointer-events-none absolute right-0 bottom-0 hidden text-muted lg:block">Drag to rotate</p>
          </div>
        </div>

        <h1
          id="hero-title"
          data-hero-title
          className="display relative order-[-1] -mb-[0.06em] pt-5 pb-[clamp(0.75rem,2vw,1.5rem)] lg:order-none lg:pt-0 text-[clamp(3.6rem,9.6vw,12rem)] text-fg"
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
