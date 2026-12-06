import { work } from '@/lib/content'
import { SectionHead } from './section-head'

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <SectionHead
          id="work-title"
          command="git log --graph --first-parent career"
          title="Where I've shipped"
          lede="Five years across travel, consulting and product teams. Most recent first, the way git shows it."
        />

        <ol className="work-log relative mt-14 md:mt-20">
          {/* the branch rail draws itself as the log scrolls past */}
          <span aria-hidden="true" className="absolute top-2 bottom-0 left-[7px] w-px bg-hair md:left-[calc(12rem+7px)]" />
          <span aria-hidden="true" className="rail-progress absolute top-2 bottom-0 left-[7px] w-px bg-signal md:left-[calc(12rem+7px)]" />

          <li className="relative grid gap-2 pb-12 pl-10 md:grid-cols-[12rem_1fr] md:gap-0 md:pl-0">
            <span aria-hidden="true" className="absolute top-1.5 left-0 h-[15px] w-[15px] rounded-full border border-dashed border-signal bg-cyanotype md:left-[12rem]" />
            <p className="font-mono text-[0.8125rem] text-chalk-dim md:pr-8 md:text-right">next</p>
            <p className="font-mono text-[0.875rem] text-chalk md:pl-12">
              <span className="text-signal">(staged)</span> Your team. Open to senior roles and consulting.{' '}
              <a href="#contact" className="link-u text-signal">
                Start a conversation
              </a>
            </p>
          </li>

          {work.map((w) => (
            <li key={w.hash} className="relative grid gap-3 pb-16 pl-10 last:pb-0 md:grid-cols-[12rem_1fr] md:gap-0 md:pl-0">
              <span
                aria-hidden="true"
                className="absolute top-1.5 left-0 h-[15px] w-[15px] rounded-full border-2 border-signal bg-cyanotype md:left-[12rem]"
              />
              <div className="font-mono text-[0.8125rem] leading-6 text-chalk-dim md:pr-8 md:text-right">
                <span className="text-signal">{w.hash}</span>
                <br />
                <time>{w.start}</time> to <time>{w.end}</time>
              </div>

              <article className="md:pl-12">
                <h3 className="headline text-[clamp(1.75rem,3.4vw,2.75rem)] text-chalk">
                  {w.role}
                  <span className="block text-chalk-dim">
                    {w.company}, {w.where}
                  </span>
                </h3>
                <p className="mt-4 max-w-[62ch] text-[1.0625rem] text-chalk">{w.summary}</p>
                <ul className="mt-5 max-w-[68ch] space-y-3">
                  {w.points.map((pt) => (
                    <li key={pt} className="relative pl-6 text-chalk-dim">
                      <span aria-hidden="true" className="absolute top-0 left-0 font-mono text-line">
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
    </section>
  )
}
