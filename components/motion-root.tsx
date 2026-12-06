'use client'

import { useEffect } from 'react'

// Loads GSAP + Lenis after hydration so they never block first paint.
export function MotionRoot() {
  useEffect(() => {
    let cleanup: (() => void) | undefined
    let cancelled = false
    const run = () =>
      import('@/lib/motion').then((m) => {
        if (!cancelled) cleanup = m.initMotion()
      })
    // let the first paint and hydration settle before loading GSAP
    if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 600 })
    else setTimeout(run, 200)
    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])
  return null
}
