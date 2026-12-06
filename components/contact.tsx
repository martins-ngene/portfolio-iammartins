import { site, socials } from '@/lib/content'
import { Terminal } from './terminal'
import { CopyEmail } from './copy-email'
import { Roll, ArrowOut } from './btn-parts'

export function Contact() {
  return (
    <section id="contact" data-contact aria-labelledby="contact-title" className="relative overflow-hidden bg-accent text-black">
      <div className="wrap py-[clamp(5rem,10vw,9rem)]">
        <p className="label mb-6 text-black" aria-hidden="true">
          $ ssh martins@iammartins.com
        </p>
        <h2 id="contact-title" data-split-scrub className="display text-[clamp(2.4rem,15vw,16rem)] whitespace-nowrap">
          Let&rsquo;s talk.
        </h2>

        <div className="mt-[clamp(3rem,6vw,5rem)] grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <p className="title max-w-[24ch] text-[clamp(1.6rem,2.6vw,2.4rem)]">
              Tell me what keeps paging you. A flaky pipeline, a process that eats someone&rsquo;s week, a system you want to stop babysitting.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${site.email}`} className="btn btn-black">
                <Roll>{site.email}</Roll>
                <ArrowOut />
              </a>
              <CopyEmail email={site.email} />
            </div>
            <ul className="mt-12 border-t border-black/25">
              {socials.map((s) => (
                <li key={s.label} className="border-b border-black/25">
                  <a href={s.href} target="_blank" rel="me noopener" className="group flex min-h-14 items-center justify-between gap-4 py-3">
                    <span className="title text-[1.5rem] transition-transform duration-300 [transition-timing-function:var(--ease-emphasized)] group-hover:translate-x-2">
                      {s.label}
                    </span>
                    <span className="label text-[0.8125rem] text-black">{s.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 lg:col-span-6 lg:self-end">
            <Terminal />
          </div>
        </div>
      </div>
    </section>
  )
}
