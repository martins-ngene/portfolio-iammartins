'use client'

import { useEffect, useState } from 'react'
import { site } from '@/lib/content'

const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'Writing', href: site.blog, external: true },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-[background-color,border-color] duration-300 ${
        scrolled || open
          ? 'border-b border-hair bg-cyanotype/85 backdrop-blur-md supports-[backdrop-filter]:bg-cyanotype/70'
          : 'border-b border-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="wrap flex h-full items-center justify-between gap-4">
        <a href="#top" className="flex min-h-12 items-center gap-2 font-mono text-[0.875rem] text-chalk" aria-label="Martins Ngene, back to top">
          <span className="text-signal" aria-hidden="true">~/</span>
          <span>martins-ngene</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  {...(item.external ? { target: '_blank', rel: 'noopener' } : {})}
                  className="btn btn-text !px-4 !text-chalk-dim hover:!text-chalk"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="ml-2">
              <a href="#contact" className="btn btn-filled !min-h-10 !px-5 text-[0.875rem]">
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="btn btn-outlined !h-12 !w-12 !justify-center !p-0 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 7h14M3 13h14" />}
          </svg>
        </button>
      </div>

    </header>
      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 bg-cyanotype md:hidden"
      >
        <nav aria-label="Mobile" className="wrap grid-paper flex h-full flex-col pt-6 pb-10">
          <ul className="flex flex-col">
            {[...nav, { label: 'Contact', href: '#contact' }].map((item) => (
              <li key={item.label} className="border-b border-hair">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  {...('external' in item && item.external ? { target: '_blank', rel: 'noopener' } : {})}
                  className="headline flex min-h-16 items-center py-4 text-[2.5rem]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-auto font-mono text-[0.8125rem] text-chalk-dim">{site.email}</p>
        </nav>
      </div>
    </>
  )
}
