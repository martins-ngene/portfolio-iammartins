import { work } from '@/lib/content'
import { SectionTitle } from './section-title'

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-bg py-[clamp(5rem,11vw,10rem)]">
      <div className="wrap">
        <SectionTitle
          id="work-title"
          command="git log --graph --first-parent career"
          title="Where I've shipped"
          lede="Six years across travel, consulting and product teams. Most recent first, the way git prints it."
        />

        <div className="relative mt-[clamp(3rem,7vw,6rem)]">
          {/* branch rail, drawn by scroll */}
          <svg data-rail aria-hidden="true" className="absolute top-0 left-[7px] h-full w-[3px] overflow-visible lg:left-[calc(25%+7px)]" preserveAspectRatio="none" viewBox="0 0 2 100">
            <line x1="1" y1="0" x2="1" y2="100" stroke="var(--line-strong)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <line data-rail-draw x1="1" y1="0" x2="1" y2="100" stroke="var(--accent)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>

          <ol>
            <li className="relative grid gap-2 pb-14 pl-10 lg:grid-cols-4 lg:pl-0">
              <span aria-hidden="true" className="absolute top-1 left-0 h-4 w-4 rounded-full border-2 border-dashed border-accent bg-bg lg:left-1/4" />
              <p className="label text-muted lg:pr-10 lg:text-right">next</p>
              <p className="label text-[0.875rem] lg:col-span-3 lg:pl-14">
                <span className="text-accent-ink">(staged)</span> Your team. Open to engineering-related positions and consulting, remote or with relocation.{' '}
                <a href="#contact" className="underline decoration-accent underline-offset-4">
                  Start a conversation
                </a>
              </p>
            </li>

            {work.map((w) => (
              <li key={w.hash} data-commit className="relative grid gap-3 pb-20 pl-10 last:pb-0 lg:grid-cols-4 lg:pl-0">
                <span aria-hidden="true" data-commit-dot className="absolute top-1 left-0 h-4 w-4 rounded-full border-2 border-accent bg-bg lg:left-1/4" />
                <div className="label leading-6 text-muted lg:pr-10 lg:text-right">
                  <span data-scramble className="text-accent-ink">
                    {w.hash}
                  </span>
                  <br />
                  {w.start} to {w.end}
                </div>
                <article className="lg:col-span-3 lg:pl-14">
                  <h3 className="display text-[clamp(2rem,4vw,3.9rem)]">
                    <span data-split-scroll data-hide className="block">
                      {w.company}
                    </span>
                  </h3>
                  <p className="title mt-3 text-[clamp(1.2rem,1.8vw,1.6rem)] text-muted">{w.role}</p>
                  <p className="label mt-3 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[0.8125rem] text-fg">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="text-accent-ink">
                      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                      <circle cx="12" cy="9.5" r="2.5" />
                    </svg>
                    <span className="sr-only">Location: </span>
                    {w.where}
                  </p>
                  <p data-fade data-hide className="mt-6 max-w-[60ch] text-[1.0625rem]">
                    {w.summary}
                  </p>
                  <ul className="mt-5 max-w-[68ch] space-y-3">
                    {w.points.map((pt) => (
                      <li key={pt} data-fade data-hide className="relative pl-6 text-muted">
                        <span aria-hidden="true" className="absolute top-0 left-0 font-mono text-accent-ink">
                          +
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Tools used at ${w.company}`}>
                    {w.stack.map((s) => (
                      <li key={s} className="chip">
                        {s}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
