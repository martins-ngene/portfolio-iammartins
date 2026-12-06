import { layers } from '@/lib/content'
import { SectionHead } from './section-head'

export function Stack() {
  const total = layers.length
  return (
    <section id="stack" aria-labelledby="stack-title" className="relative py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <SectionHead
          id="stack-title"
          command="cat /proc/stack"
          title="The stack, top to bottom"
          lede="Like a packet on its way to the wire, every request picks up a layer of responsibility. These are the layers I work in. Open one for detail."
        />

        <div className="mt-14 md:mt-20 md:grid md:grid-cols-[12rem_1fr]">
          <p className="hidden pr-8 text-right font-mono text-[0.8125rem] text-chalk-dim md:block" aria-hidden="true">
            request enters
            <br />
            <span className="text-signal">&darr;</span>
          </p>

          <ul className="border-t border-hair md:pl-12">
            {layers.map((l, i) => (
              <li key={l.name} className="border-b border-hair">
                <details className="layer group">
                  <summary className="grid min-h-[4.5rem] grid-cols-[2.75rem_1fr_auto] items-center gap-x-3 py-4 transition-colors duration-150 hover:bg-drafting/30 sm:grid-cols-[3.5rem_1fr_auto_auto] sm:gap-x-6">
                    <span className="font-mono text-[0.8125rem] text-signal">L{total - i}</span>
                    <span className="min-w-0">
                      <span className="headline block text-[clamp(1.5rem,3vw,2.25rem)] text-chalk">{l.name}</span>
                      <span className="block text-[0.9375rem] text-chalk-dim">{l.role}</span>
                    </span>
                    {/* encapsulation: each lower layer wraps the one above in another header */}
                    <span aria-hidden="true" className="hidden items-center gap-[3px] sm:flex">
                      {Array.from({ length: i }).map((_, k) => (
                        <span key={k} className="h-5 w-3 rounded-[3px] border border-line/60" />
                      ))}
                      <span className="h-5 w-10 rounded-[3px] bg-signal/80" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="layer-caret grid h-10 w-10 place-items-center rounded-full border border-hair text-chalk-dim"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M7 1v12M1 7h12" />
                      </svg>
                    </span>
                  </summary>
                  <div className="grid gap-5 pb-8 pl-[3.5rem] sm:pl-[5rem]">
                    <p className="max-w-[62ch] text-chalk-dim">{l.body}</p>
                    <ul className="flex flex-wrap gap-2" aria-label={`${l.name} tools`}>
                      {l.tools.map((t) => (
                        <li key={t} className="chip !text-chalk">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
