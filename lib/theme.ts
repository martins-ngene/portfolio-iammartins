export type Theme = 'light' | 'dark'

/*
  Switches theme with one uniform transition for the whole page (View Transitions API):
  going dark, the black page expands as a circle from the toggle; going light, the
  black page contracts back into it. Falls back to an instant switch where the API
  is missing or reduced motion is on.
*/
export function applyTheme(next: Theme | 'toggle', origin?: { x: number; y: number }): Theme {
  const html = document.documentElement
  const target: Theme = next === 'toggle' ? (html.dataset.theme === 'dark' ? 'light' : 'dark') : next
  if (html.dataset.theme === target) return target

  const commit = () => {
    html.dataset.theme = target
    try {
      localStorage.setItem('theme', target)
    } catch {}
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }
  if (!doc.startViewTransition || reduce) {
    commit()
    return target
  }

  const x = origin?.x ?? innerWidth - 80
  const y = origin?.y ?? 32
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const toDark = target === 'dark'
  html.dataset.vt = toDark ? 'to-dark' : 'to-light'

  const vt = doc.startViewTransition(commit)
  vt.ready.then(() => {
    const small = `circle(0px at ${x}px ${y}px)`
    const big = `circle(${r}px at ${x}px ${y}px)`
    const anim = html.animate(
      { clipPath: toDark ? [small, big] : [big, small] },
      {
        duration: 750,
        easing: 'cubic-bezier(0.62, 0.05, 0.01, 0.99)',
        pseudoElement: toDark ? '::view-transition-new(root)' : '::view-transition-old(root)',
        fill: 'forwards',
      },
    )
    anim.finished.finally(() => delete html.dataset.vt)
  })
  return target
}
