import { NetworkCanvas } from './network-canvas'
import { site, proof } from '@/lib/content'

const lines = ['Systems that', 'keep running', 'when nobody', 'is watching.']

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="grid-paper relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[var(--header-h)]"
    >
      {/* vignette keeps the grid quiet behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_0%_100%,var(--cyanotype)_30%,transparent_75%)]"
      />
      <div className="absolute inset-0 -z-[5] touch-pan-y">
        <NetworkCanvas />
      </div>

      <div className="wrap pointer-events-none relative mt-auto flex flex-col pt-[34svh] pb-6 md:pt-24 md:pb-10">
        <p className="boot-fade pointer-events-auto mb-5 inline-flex items-center gap-3 self-start md:mb-6 rounded-full border border-hair bg-cyanotype/80 py-2 pr-4 pl-3 font-mono text-[0.8125rem] text-chalk-dim backdrop-blur-sm">
          <span className="pulse-dot" aria-hidden="true" />
          {site.availability}
        </p>

        <h1 id="hero-title" className="display max-w-[12ch] text-[clamp(2.75rem,min(7.6vw,11.5svh),8.5rem)] text-chalk">
          <span className="sr-only">Martins Ngene, senior full stack engineer. </span>
          {lines.map((l, i) => (
            <span key={l} className="boot-line">
              <span style={{ ['--i' as string]: i }}>{l}</span>
            </span>
          ))}
        </h1>

        <div className="boot-fade pointer-events-auto mt-6 grid gap-6 md:mt-10 md:gap-8 md:grid-cols-[minmax(0,34rem)_auto] md:items-end md:justify-between">
          <p className="max-w-[34rem] text-base leading-relaxed text-chalk-dim md:text-[1.125rem]">
            I&rsquo;m <strong className="font-medium text-chalk">Martins Ngene</strong>, a senior full stack engineer. I build
            distributed backends, event-driven pipelines and AI automation in TypeScript, Go and Python, then make them
            observable enough to leave alone.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className="btn btn-filled">
              Email me
            </a>
            <a href="#work" className="btn btn-outlined">
              See my work
            </a>
          </div>
        </div>
      </div>

      {/* status bar: proof points as telemetry */}
      <div className="boot-fade relative border-t border-hair bg-cyanotype-deep/70 backdrop-blur-sm">
        <ul className="wrap flex snap-x gap-x-10 gap-y-2 overflow-x-auto py-3 font-mono text-[0.8125rem] whitespace-nowrap text-chalk-dim [scrollbar-width:none] md:justify-between">
          {proof.map((p) => (
            <li key={p.label} className="flex snap-start items-baseline gap-2">
              <strong className="font-medium text-signal">{p.value}</strong>
              <span>{p.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
