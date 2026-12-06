import { projects } from '@/lib/content'
import { SectionHead } from './section-head'
import { Schematic, SchematicDefs } from './schematics'

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative bg-cyanotype-deep py-[clamp(5rem,12vw,10rem)]">
      <SchematicDefs />
      <div className="wrap">
        <SectionHead
          id="projects-title"
          command="ls ~/projects --sort=time"
          title="Things I've built"
          lede="Side projects and products where I owned the architecture end to end."
        />

        <div className="mt-14 flex flex-col gap-6 md:mt-20 md:gap-8">
          {projects.map((p) => (
            <article
              key={p.slug}
              aria-labelledby={`p-${p.slug}`}
              className="proj group grid overflow-hidden rounded-[var(--shape-xl)] border border-hair bg-drafting/40 transition-colors duration-300 hover:border-hair-strong lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"
            >
              <div className="flex flex-col p-6 sm:p-8 lg:p-12">
                <p className="mb-5 inline-flex items-center gap-2 self-start rounded-full border border-hair px-3 py-1 font-mono text-[0.75rem] text-chalk-dim">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${p.status.startsWith('Live') ? 'bg-signal' : 'bg-line'}`}
                  />
                  {p.status}
                </p>
                <h3 id={`p-${p.slug}`} className="display text-[clamp(2.5rem,5vw,4rem)] text-chalk">
                  {p.name}
                </h3>
                <p className="mt-4 max-w-[40ch] text-[1.1875rem] leading-snug text-chalk">{p.oneLiner}</p>
                <p className="mt-4 max-w-[60ch] text-chalk-dim">{p.detail}</p>

                <ul className="mt-6 space-y-2 font-mono text-[0.8125rem] text-chalk">
                  {p.facts.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span aria-hidden="true" className="text-signal">
                        &gt;
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${p.name} stack`}>
                  {p.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>

                {p.links.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-3 pt-8">
                    {p.links.map((l, i) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener"
                        className={`btn ${i === 0 ? 'btn-filled' : 'btn-outlined'}`}
                      >
                        {l.label}
                        <span className="sr-only"> for {p.name} (opens in a new tab)</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid-paper-fine relative flex items-center border-t border-hair p-4 sm:p-8 lg:border-t-0 lg:border-l">
                <Schematic slug={p.slug} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
