'use client'

import { useEffect, useState } from 'react'
import { applyTheme, type Theme } from '@/lib/theme'

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    const html = document.documentElement
    setTheme((html.dataset.theme as Theme) ?? 'light')
    // keep the icon in sync when something else (the terminal) changes the theme
    const mo = new MutationObserver(() => setTheme(html.dataset.theme as Theme))
    mo.observe(html, { attributes: true, attributeFilter: ['data-theme'] })
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => {
      if (localStorage.getItem('theme')) return
      applyTheme(e.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', onChange)
    return () => {
      mo.disconnect()
      mq.removeEventListener('change', onChange)
    }
  }, [])

  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        applyTheme('toggle', { x: r.left + r.width / 2, y: r.top + r.height / 2 })
      }}
      aria-label={label}
      title={label}
      className="btn btn-line !h-10 !w-10 !min-h-10 !p-0"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        {theme === 'dark' ? (
          <>
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
          </>
        ) : (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        )}
      </svg>
    </button>
  )
}
