'use client'

import { useEffect, useState } from 'react'
import { site } from '@/lib/content'
import { ThemeToggle } from './theme-toggle'

const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Pipeline', href: '#pipeline' },
  { label: 'Stack', href: '#stack' },
  { label: 'Projects', href: '#projects' },
  { label: 'Writing', href: site.blog, external: true },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        data-header
        className="fixed inset-x-0 top-0 z-[60] text-fg mix-blend-normal"
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-4">
          <a href="#top" data-nav-item className="flex min-h-12 items-center gap-2.5" aria-label="Martins Ngene, back to top">
            <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-[6px] bg-accent font-mono text-[13px] font-medium text-black">
              M_
            </span>
            <span className="text-[0.95rem] font-semibold tracking-tight">Martins Ngene</span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[0.9rem] font-medium">
              {nav.map((item) => (
                <li key={item.label} data-nav-item>
                  <a
                    href={item.href}
                    {...(item.external ? { target: '_blank', rel: 'noopener' } : {})}
                    className="group relative inline-flex min-h-12 items-center"
                  >
                    {item.label}
                    <span className="absolute inset-x-0 bottom-3 h-px origin-right scale-x-0 bg-current transition-transform duration-300 [transition-timing-function:var(--ease-emphasized)] group-hover:origin-left group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span data-nav-item>
              <ThemeToggle />
            </span>
            <a href="#contact" data-nav-item className="btn btn-accent hidden !min-h-10 !px-5 text-[0.875rem] sm:inline-flex">
              Let&rsquo;s talk
            </a>
            <button
              type="button"
              data-nav-item
              className="btn btn-line !h-12 !w-12 !p-0 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
                {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 7h14M3 13h14" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-nav" hidden={!open} className="fixed inset-0 z-[55] bg-bg pt-[var(--header-h)] lg:hidden">
        <nav aria-label="Mobile" className="wrap flex h-full flex-col pb-10">
          <ul className="mt-6 flex flex-col">
            {[...nav, { label: 'Contact', href: '#contact' }].map((item) => (
              <li key={item.label} className="border-b border-line">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  {...('external' in item && item.external ? { target: '_blank', rel: 'noopener' } : {})}
                  className="display flex min-h-16 items-center py-3 text-[2.4rem]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="label mt-auto flex flex-col gap-2 text-muted">
            <p className="flex items-start gap-2 text-fg">
              <span className="mt-[0.45em] h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {site.availability}
            </p>
            <p className="pl-4">{site.workMode}</p>
            <a href={`mailto:${site.email}`} className="pl-4 underline decoration-accent underline-offset-4">
              {site.email}
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
