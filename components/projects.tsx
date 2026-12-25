import { projects } from '@/lib/content'
import { SectionTitle } from './section-title'
import { Schematic } from './schematics'
import { Roll, ArrowOut } from './btn-parts'

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative bg-bg py-[clamp(5rem,11vw,10rem)]">
      <div className="wrap">
        <SectionTitle
          id="projects-title"
          command="ls ~/projects --sort=time"
          title="Things I've built"
          lede="Products, hackathon builds and side projects. Where I worked with a team, the card says so."
        />

        {/* stacked cards: each one pins and the previous one recedes beneath it */}
        <div className="mt-[clamp(3rem,7vw,6rem)] flex flex-col gap-[6vh]">
          {projects.map((p, i) => (
            <article
              key={p.slug}
              data-card
              aria-labelledby={`p-${p.slug}`}
              className="proj relative grid origin-top lg:sticky overflow-hidden rounded-[var(--shape-xl)] border border-line bg-surface lg:min-h-[78vh] lg:grid-cols-2"
              style={{ top: `calc(var(--header-h) + ${i * 8}px)` }}
            >
              <span data-card-shade aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-black opacity-0" />
              <div className="flex flex-col p-6 sm:p-10 lg:p-12">
                <div className="flex items-center justify-between gap-4">
                  <span className="label shrink-0 text-muted">0{i + 1} / 0{projects.length}</span>
                  <div className="flex flex-wrap justify-end gap-2">
                    {p.team && <span className="label inline-flex items-center rounded-full border border-line px-3 py-1 text-muted">Team project</span>}
                    <span className="label inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-muted">
                      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${p.status.startsWith('Live') ? 'bg-accent' : 'bg-faint'}`} />
                      {p.status}
                    </span>
                  </div>
                </div>
                <h3 id={`p-${p.slug}`} className="display mt-8 text-[clamp(2.1rem,4.6vw,5.6rem)]">
                  {p.name}
                </h3>
                <p className="title mt-4 max-w-[26ch] text-[clamp(1.35rem,2vw,1.9rem)]">{p.oneLiner}</p>
                <p className="mt-4 max-w-[58ch] text-muted">{p.detail}</p>
                <ul className="label mt-6 space-y-1.5 text-[0.8125rem]">
                  {p.facts.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span aria-hidden="true" className="text-accent-ink">&gt;</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
                  <ul className="flex flex-wrap gap-1.5" aria-label={`${p.name} stack`}>
                    {p.stack.map((s) => (
                      <li key={s} className="chip">
                        {s}
                      </li>
                    ))}
                  </ul>
                  {p.links.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {p.links.map((l, k) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener" className={`btn ${k === 0 ? 'btn-ink' : 'btn-line'}`}>
                          <Roll>{l.label}</Roll>
                          <ArrowOut />
                          <span className="sr-only"> for {p.name} (opens in a new tab)</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center bg-accent bg-[radial-gradient(rgb(0_0_0/0.16)_1px,transparent_1.2px)] [background-size:22px_22px] p-5 text-black sm:p-10">
                <Schematic slug={p.slug} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
