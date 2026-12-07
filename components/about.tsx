import { marquee, proof } from '@/lib/content'

function Row({ reverse }: { reverse?: boolean }) {
  // one copy per half: the track is two halves and loops at -50%
  const items = marquee
  return (
    <div className="overflow-hidden" aria-hidden="true">
      <div data-marquee data-reverse={reverse ? '1' : undefined} className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {items.map((m, i) => (
              <span key={`${k}-${i}`} className="flex items-center">
                <span
                  className={`display px-[0.35em] text-[clamp(2rem,4.6vw,4.8rem)] ${reverse ? 'text-transparent [-webkit-text-stroke:1.5px_var(--fg)]' : ''}`}
                >
                  {m}
                </span>
                <span className="h-[0.9rem] w-[0.9rem] shrink-0 bg-accent" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function About() {
  return (
    <section
      id="about"
      data-overlap
      aria-labelledby="about-title"
      className="relative z-10 -mt-px rounded-t-[var(--shape-xl)] border-t border-line bg-bg pt-[clamp(3rem,7vw,6rem)] pb-[clamp(5rem,10vw,9rem)]"
    >
      <div className="flex flex-col gap-1 border-y border-line py-4">
        <Row />
        <Row reverse />
      </div>

      <div className="wrap mt-[clamp(4rem,9vw,8rem)]">
        <h2 id="about-title" className="sr-only">
          About Martins
        </h2>
        <p data-spread className="display flex justify-between text-[6vw]">
          <span className="sr-only">Shipping systems since 2020</span>
          {['Shipping', 'systems', 'since', '2020'].map((w) => (
            <span key={w} data-spread-word aria-hidden="true">
              {w}
            </span>
          ))}
        </p>

        <div className="mt-[clamp(3rem,7vw,6rem)] grid gap-12 lg:grid-cols-12">
          <p data-lines data-hide className="title text-[clamp(1.6rem,3.1vw,3rem)] lg:col-span-7">
            I started in the browser, followed the data into the backend, and kept going until I was the person building the
            systems the business runs on. Now I take processes that live on human attention and turn them into software that
            doesn&rsquo;t need it.
          </p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 self-end lg:col-span-5">
            {proof.map((p) => (
              <div key={p.label} className="flex flex-col-reverse border-t border-line-strong pt-4">
                <dt className="label mt-2 block text-muted">{p.label}</dt>
                <dd className="display text-[clamp(2.4rem,4.6vw,4.4rem)]">
                  {p.prefix}
                  <span data-counter={p.value}>{p.value}</span>
                  <span className="text-accent">{p.suffix}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
