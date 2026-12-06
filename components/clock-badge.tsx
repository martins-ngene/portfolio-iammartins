'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { LocalClock } from './local-clock'

const MY_OFFSET_MIN = 60 // UTC+1, no daylight saving in Nigeria

function describeGap(): { yours: string; gap: string } {
  const now = new Date()
  const yours = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).format(now)
  const visitorOffset = -now.getTimezoneOffset() // minutes east of UTC
  const diff = MY_OFFSET_MIN - visitorOffset
  if (diff === 0) return { yours, gap: 'Same time zone as you' }
  const h = Math.abs(diff) / 60
  const label = Number.isInteger(h) ? `${h} h` : `${h.toFixed(1)} h`
  return { yours, gap: diff > 0 ? `${label} ahead of you` : `${label} behind you` }
}

/* Martins' clock with a tooltip on hover, focus or tap that compares it to the visitor's time */
export function ClockBadge() {
  const [open, setOpen] = useState(false)
  const [info, setInfo] = useState<{ yours: string; gap: string } | null>(null)
  const id = useId()
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!open) return
    setInfo(describeGap())
    const onDoc = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <span
      ref={ref}
      className="relative"
      // hover only for real mice; touch browsers fire a synthetic mouseleave right after a tap
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}>
      <button
        type="button"
        aria-describedby={id}
        aria-expanded={open}
        onClick={() => setOpen(true)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className="group inline-flex min-h-8 items-center gap-1.5 rounded-full px-2 py-1 -mx-2 transition-colors duration-200 hover:bg-fg/5 hover:text-fg"
      >
        <span className="relative grid h-2 w-2 place-items-center" aria-hidden="true">
          <span className="absolute h-2 w-2 animate-ping rounded-full bg-accent/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        </span>
        <LocalClock /> UTC+1
      </button>
      <span
        id={id}
        role="tooltip"
        className={`clock-tip absolute top-[calc(100%+8px)] right-0 z-20 w-max min-w-[15rem] rounded-[var(--shape-md)] border border-line bg-bg p-3 text-left text-fg shadow-[0_12px_32px_-12px_rgb(0_0_0/0.35)] ${open ? 'is-open' : ''}`}
      >
        <span className="block text-muted">Martins&rsquo; local time</span>
        <span className="mt-1 block text-[0.8125rem]">Nigeria, UTC+1 (West Africa Time)</span>
        <span className="mt-2 block border-t border-line pt-2">
          {info ? (
            <>
              Your time: <span className="text-fg">{info.yours}</span>
              <span className="block text-accent-ink">{info.gap}</span>
            </>
          ) : (
            ' '
          )}
        </span>
      </span>
    </span>
  )
}
