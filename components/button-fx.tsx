'use client'

import { useEffect } from 'react'

/*
  Delegated effects for every .btn on the page:
  - Material ripple from the exact press point (touch and mouse)
  - Magnetic pull toward the pointer on fine pointers, springing back on leave
*/
export function ButtonFX() {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const fine = matchMedia('(pointer: fine)').matches

    const onDown = (e: PointerEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>('.btn')
      if (!btn) return
      const r = btn.getBoundingClientRect()
      const size = Math.hypot(r.width, r.height) * 2
      const dot = document.createElement('span')
      dot.className = 'btn-ripple'
      dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`
      btn.appendChild(dot)
      dot.addEventListener('animationend', () => dot.remove(), { once: true })
    }

    let active: HTMLElement | null = null
    const onMove = (e: PointerEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>('.btn')
      if (active && active !== btn) release(active)
      if (!btn) return
      active = btn
      const r = btn.getBoundingClientRect()
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2)
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2)
      btn.style.setProperty('--mx', `${dx * 6}px`)
      btn.style.setProperty('--my', `${dy * 5}px`)
      btn.classList.add('is-magnet')
    }
    const release = (btn: HTMLElement) => {
      btn.style.setProperty('--mx', '0px')
      btn.style.setProperty('--my', '0px')
      btn.classList.remove('is-magnet')
      if (active === btn) active = null
    }
    const onLeave = (e: PointerEvent) => {
      const btn = (e.target as HTMLElement).closest?.('.btn') as HTMLElement | null
      if (btn && !btn.contains(e.relatedTarget as Node)) release(btn)
    }

    document.addEventListener('pointerdown', onDown, { passive: true })
    if (fine) {
      document.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerout', onLeave, { passive: true })
    }
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerout', onLeave)
    }
  }, [])
  return null
}
