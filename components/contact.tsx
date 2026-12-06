import { site, socials } from '@/lib/content'
import { Terminal } from './terminal'
import { CopyEmail } from './copy-email'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="grid-paper relative py-[clamp(5rem,12vw,10rem)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_20%_40%,var(--cyanotype)_35%,transparent_80%)]"
      />
      <div className="wrap relative grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
        <div>
          <h2 id="contact-title" className="display text-[clamp(3rem,8.5vw,7.5rem)] text-chalk">
            Tell me what keeps paging you.
          </h2>
          <p className="mt-8 max-w-[46ch] text-[1.125rem] text-chalk-dim">
            A flaky pipeline, a process that eats someone&rsquo;s week, a system you want to stop babysitting. I&rsquo;m{' '}
            {site.availability.toLowerCase()}.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${site.email}`} className="btn btn-filled">
              Email {site.email}
            </a>
            <CopyEmail email={site.email} />
          </div>

          <ul className="mt-12 grid grid-cols-1 border-t border-hair sm:grid-cols-2">
            {socials.map((s) => (
              <li key={s.label} className="border-b border-hair sm:odd:border-r sm:odd:pr-6 sm:even:pl-6">
                <a
                  href={s.href}
                  target="_blank"
                  rel="me noopener"
                  className="group flex min-h-14 items-center justify-between gap-4 py-3"
                >
                  <span className="text-chalk">{s.label}</span>
                  <span className="link-u truncate font-mono text-[0.8125rem] text-chalk-dim group-hover:text-signal">
                    {s.handle}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Terminal />
      </div>
    </section>
  )
}
