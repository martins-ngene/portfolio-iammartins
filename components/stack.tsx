import { layers } from '@/lib/content'

/* Always black. Desktop: pinned; a packet drops through L7..L1 as you scroll,
   gaining a header at each layer (encapsulation) while that layer lights up. */
export function Stack() {
  const total = layers.length
  return (
    <section id="stack" data-stack aria-labelledby="stack-title" className="relative bg-black text-white">
      <div data-stack-pin className="wrap flex min-h-[100svh] flex-col justify-center py-[clamp(4rem,8vw,6rem)] lg:py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 lg:mb-10">
          <div>
            <p className="label mb-3 text-white/55" aria-hidden="true">
              <span className="text-accent">$</span> cat /proc/stack
            </p>
            <h2 id="stack-title" className="title text-[clamp(1.6rem,2.4vw,2.25rem)]">
              The stack, top to bottom. Every request picks up a layer on its way to the wire.
            </h2>
          </div>
          {/* encapsulation readout */}
          <div className="hidden items-center gap-[3px] lg:flex" aria-hidden="true">
            <span className="label mr-3 text-white/55">frame</span>
            {layers.map((_, i) => (
              <span key={i} data-stack-hdr className="h-6 w-4 rounded-[3px] border border-white/25 transition-colors duration-200" />
            ))}
            <span className="h-6 w-12 rounded-[3px] bg-accent" />
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <ol className="relative lg:col-span-7">
            <span data-stack-packet aria-hidden="true" className="absolute top-0 -left-1 hidden h-4 w-4 bg-accent lg:block" />
            {layers.map((l, i) => (
              <li key={l.name} data-stack-row className="group lg:pl-8">
                <div className="flex items-baseline gap-4 border-b border-white/10 py-1 lg:border-0">
                  <span className="label w-8 shrink-0 text-accent">L{total - i}</span>
                  <span className="display text-[clamp(1.7rem,min(4.1vw,7svh),4.6rem)] whitespace-nowrap text-white/40 transition-colors duration-300 group-[.is-active]:text-white">
                    {l.name}
                  </span>
                </div>
                {/* mobile detail */}
                <div className="pb-6 pl-12 lg:hidden">
                  <p className="text-white/65">{l.body}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {l.tools.map((t) => (
                      <li key={t} className="chip !border-white/20 !text-white/80">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <div className="relative hidden lg:col-span-5 lg:block">
            {layers.map((l, i) => (
              <div
                key={l.name}
                data-stack-detail
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-0 transition-[opacity,transform] duration-500 [transition-timing-function:var(--ease-emphasized)] [&.is-active]:opacity-100"
              >
                <p className="label text-accent">
                  L{total - i} / {l.role}
                </p>
                <p className="title mt-4 text-[clamp(1.6rem,2.3vw,2.2rem)]">{l.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {l.tools.map((t) => (
                    <li key={t} className="chip !border-white/20 !text-white/85">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
