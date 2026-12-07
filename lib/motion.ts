import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { CustomEase } from 'gsap/CustomEase'
import Lenis from 'lenis'
import { ACCENT } from './brand'

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, DrawSVGPlugin, MotionPathPlugin, CustomEase)

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s)
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s))
const show = (els: Element | Element[] | null) => els && gsap.set(els, { visibility: 'visible' })

export function initMotion() {
  const html = document.documentElement
  const motionOn = html.classList.contains('motion')

  if (!motionOn) {
    // Reduced motion: no smooth scroll, no loops. Reveal everything, set end states.
    show($$('[data-hide]'))
    const h = $('[data-pl-hours]')
    if (h) h.textContent = '0.0'
    $$('[data-pl-step]').forEach((s) => s.classList.add('is-active'))
    $$('[data-stack-row]').forEach((s) => s.classList.add('is-active'))
    return () => {}
  }

  CustomEase.create('primary', '0.62, 0.05, 0.01, 0.99')
  CustomEase.create('primary-out', '0.17, 0.84, 0.44, 1')

  // ---------- smooth scroll ----------
  const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -64 } })
  // "#top" links go to scroll position 0. The hero (#top) is transformed by the
  // overlap effect lower down the page, so measuring it would stop part-way in.
  const toTop = (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest('a[href="#top"]')
    if (!a) return
    e.preventDefault()
    e.stopImmediatePropagation()
    lenis.scrollTo(0, { duration: Math.min(2, 0.8 + scrollY / 4000) })
    if (location.hash) history.replaceState(null, '', location.pathname + location.search)
  }
  document.addEventListener('click', toTop, true)
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time: number) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  const ctx = gsap.context(() => {
    intro()
    header()
    heroOverlap()
    marquees()
    spread()
    splits()
    counters()
    workLog()
    pipeline()
    stack()
    cards()
    contact()
  })

  const onLoad = () => ScrollTrigger.refresh()
  window.addEventListener('load', onLoad)
  document.fonts?.ready.then(() => ScrollTrigger.refresh())

  return () => {
    window.removeEventListener('load', onLoad)
    document.removeEventListener('click', toTop, true)
    ctx.revert()
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}

/* ---------------- intro: boot log -> wipe -> hero ---------------- */
function intro() {
  const html = document.documentElement
  const boot = $('[data-boot]')
  const tl = gsap.timeline({ defaults: { ease: 'primary' } })

  if (boot) {
    // the CSS safety timer would hide it at 3.2s; GSAP owns it now
    boot.style.animation = 'none'
    const count = $('[data-boot-count]', boot)
    const n = { v: 0 }
    tl.to(n, {
      v: 100,
      duration: 4.1,
      ease: 'none', // keeps pace with the boot log lines
      onUpdate: () => count && (count.textContent = String(Math.round(n.v)).padStart(3, '0')),
    })
      .to(boot, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.7 }, '+=0.05')
      .set(boot, { display: 'none' })
  }

  const hero = $('[data-hero]')
  if (!hero) return
  const title = $$('[data-split]', hero)
  show(title)
  const splits = title.map((el) => SplitText.create(el, { type: 'chars,words', mask: 'words', aria: 'none', charsClass: 'ch', wordsClass: 'wd' }))
  const chars = splits.flatMap((s) => s.chars)
  const box = $('[data-hero-box]', hero)
  const navItems = $$('[data-nav-item]')
  const rail = $('[data-hero-rail]', hero)
  const copy = $('[data-hero-copy]', hero)
  const cta = $('[data-hero-cta]', hero)
  const globe = $('[data-hero-globe]', hero)
  show([box, rail, copy, cta, globe].filter(Boolean) as Element[])

  const copySplit = copy ? SplitText.create(copy, { type: 'lines', mask: 'lines', aria: 'none', charsClass: 'ch', wordsClass: 'wd' }) : null

  const at = boot ? '-=0.45' : 0.1
  tl.from(chars, { yPercent: 110, duration: 1.25, stagger: { amount: 0.35 } }, at)
    .from(box, { scale: 0, rotate: -90, duration: 1.1 }, '<0.15')
    .from(globe, { clipPath: 'inset(0% 0% 0% 100%)', duration: 1.3 }, '<')
    .from(navItems, { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.05, clearProps: 'transform' }, '<0.1')
    .from(rail, { autoAlpha: 0, y: 12, duration: 0.8 }, '<0.1')
    .from(copySplit?.lines ?? [], { yPercent: 100, duration: 1, stagger: 0.07 }, '<0.1')
    .from(cta, { autoAlpha: 0, y: 20, duration: 0.9 }, '<0.2')
}

/* ---------------- header hides on scroll down ---------------- */
function header() {
  const h = $('[data-header]')
  if (!h) return
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      const y = self.scroll()
      h.classList.toggle('is-scrolled', y > 40)
      if (y > 300 && self.direction === 1) gsap.to(h, { yPercent: -110, duration: 0.5, ease: 'power3.out', overwrite: true })
      else if (self.direction === -1 || y < 300) gsap.to(h, { yPercent: 0, duration: 0.5, ease: 'power3.out', overwrite: true })
    },
  })
}

/* ---------------- next section slides over the hero ---------------- */
function heroOverlap() {
  const hero = $('[data-hero]')
  const next = $('[data-overlap]')
  if (!hero || !next) return
  const shade = document.createElement('div')
  shade.style.cssText = 'position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;z-index:5'
  hero.appendChild(shade)
  gsap
    .timeline({ scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true } })
    .to(hero, { yPercent: 45, scale: 0.9, transformOrigin: '50% 0%', ease: 'none' }, 0)
    .to(shade, { opacity: 0.55, ease: 'none' }, 0)
}

/* ---------------- marquees react to scroll velocity ---------------- */
function marquees() {
  $$('[data-marquee]').forEach((track) => {
    const reverse = track.dataset.reverse === '1'
    const loop = gsap.fromTo(
      track,
      { xPercent: reverse ? -50 : 0 },
      { xPercent: reverse ? 0 : -50, duration: 30, ease: 'none', repeat: -1, paused: true },
    )
    const speed = { v: 1 }
    ScrollTrigger.create({
      trigger: track,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        track.classList.toggle('is-live', self.isActive)
        self.isActive ? loop.play() : loop.pause()
      },
      onUpdate: (self) => {
        const v = gsap.utils.clamp(-14, 14, self.getVelocity() / 140)
        gsap.fromTo(speed, { v: 1 + Math.abs(v) }, { v: 1, duration: 0.8, ease: 'power2.out', overwrite: true, onUpdate: () => loop.timeScale(speed.v * (self.direction || 1)) })
      },
    })
  })
}

/* ---------------- words spread to full width ---------------- */
function spread() {
  const wrap = $('[data-spread]')
  if (!wrap) return
  const words = $$('[data-spread-word]', wrap)
  const box = wrap.getBoundingClientRect()
  const cx = box.left + box.width / 2
  words.forEach((w) => {
    const r = w.getBoundingClientRect()
    const dx = cx - (r.left + r.width / 2)
    gsap.fromTo(
      w,
      { x: -dx * 0.9 },
      { x: 0, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top 95%', end: 'top 40%', scrub: true } },
    )
  })
}

/* ---------------- text reveals ---------------- */
function splits() {
  $$('[data-split-scroll]').forEach((el) => {
    show(el)
    SplitText.create(el, {
      type: 'chars,words',
      mask: 'words',
      aria: 'none',
      charsClass: 'ch',
      wordsClass: 'wd',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.chars, {
          yPercent: 110,
          duration: 1.1,
          ease: 'primary',
          stagger: { amount: 0.3 },
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        }),
    })
  })
  $$('[data-lines]').forEach((el) => {
    show(el)
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      aria: 'none',
      charsClass: 'ch',
      wordsClass: 'wd',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 100,
          duration: 1.1,
          ease: 'primary',
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        }),
    })
  })
  $$('[data-fade]').forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 40, filter: 'blur(6px)' },
      { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } },
    )
  })
  const fw = $('[data-footer-word]')
  if (fw) {
    const s = SplitText.create(fw, { type: 'words,chars', mask: 'chars', aria: 'none', charsClass: 'ch', wordsClass: 'wd' })
    gsap.from(s.chars, { yPercent: 100, duration: 1.2, ease: 'primary', stagger: 0.05, scrollTrigger: { trigger: fw, start: 'top 95%', once: true } })
  }
}

function counters() {
  $$('[data-counter]').forEach((el) => {
    const end = parseFloat(el.dataset.counter || '0')
    const o = { v: 0 }
    el.textContent = '0'
    gsap.to(o, {
      v: end,
      duration: 1.8,
      ease: 'power2.inOut',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      onUpdate: () => (el.textContent = String(Math.round(o.v))),
    })
  })
}

/* ---------------- git log: rail draws with scroll, hashes scramble ---------------- */
function workLog() {
  const line = $('[data-rail-draw]')
  const svg = $('[data-rail]')
  if (line && svg) {
    gsap.fromTo(
      line,
      { drawSVG: '0%' },
      { drawSVG: '100%', ease: 'none', scrollTrigger: { trigger: svg, start: 'top 70%', end: 'bottom 60%', scrub: true } },
    )
  }
  $$('[data-commit]').forEach((c) => {
    const dot = $('[data-commit-dot]', c)
    const hash = $('[data-scramble]', c)
    const tl = gsap.timeline({ scrollTrigger: { trigger: c, start: 'top 72%', once: true } })
    tl.from(dot, { scale: 0, duration: 0.6, ease: 'back.out(3)' })
    if (hash) tl.to(hash, { duration: 1.1, scrambleText: { text: hash.textContent || '', chars: '0123456789abcdef', speed: 0.5 } }, '<')
  })
}

/* ---------------- invoice pipeline ---------------- */
function pipeline() {
  const sec = $('[data-pipeline]')
  if (!sec) return
  const svg = $<SVGSVGElement>('svg', sec)!
  const hours = $('[data-pl-hours]', sec)
  const bar = $('[data-pl-bar]', sec)
  const tput = $('[data-pl-tput]', sec)
  const steps = $$('[data-pl-step]', sec)
  const posted = $('[data-pl-posted]', sec)
  const ops = $('[data-pl-ops]', sec)
  const layer = $('[data-pl-packets]', sec)!
  const cards = $$<SVGGElement>('[data-pl-card]', sec)
  const nodes = $$<SVGGElement>('[data-pl-node]', sec)
  let postedN = 1284
  let opsN = 37
  let invId = 1045

  const setProgress = (p: number) => {
    if (hours) hours.textContent = (25 * (1 - p)).toFixed(1)
    if (bar) bar.setAttribute('width', String(20 + 81 * p))
    const idx = Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999))
    steps.forEach((s, i) => s.classList.toggle('is-active', i === idx))
  }
  setProgress(0)

  const mm = gsap.matchMedia()
  mm.add('(min-width: 1024px)', () => {
    ScrollTrigger.create({
      trigger: sec,
      start: 'top top',
      end: '+=220%',
      pin: $('[data-pipeline-pin]', sec),
      scrub: true,
      onUpdate: (s) => setProgress(s.progress),
    })
  })
  mm.add('(max-width: 1023px)', () => {
    steps.forEach((s) => s.classList.add('is-active'))
    ScrollTrigger.create({ trigger: sec, start: 'top 60%', end: 'bottom 70%', onUpdate: (s) => setProgress(s.progress) })
  })

  const flash = (g: SVGGElement) => {
    const box = $$('[data-pl-box]', g)
    const txt = $$('[data-pl-text]', g)
    const icon = $$('[data-pl-icon]', g)
    gsap.timeline()
      .to(box, { attr: { fill: '#000' }, duration: 0.12 })
      .to(txt, { attr: { fill: ACCENT }, duration: 0.12 }, '<')
      .to(icon, { stroke: ACCENT, duration: 0.12 }, '<')
      .to(box, { attr: { fill: ACCENT }, duration: 0.35 }, '+=0.18')
      .to(txt, { attr: { fill: '#000' }, duration: 0.35 }, '<')
      .to(icon, { stroke: '#000', duration: 0.35 }, '<')
  }

  const shiftInbox = () => {
    gsap.to(cards[0], { autoAlpha: 0, x: 40, duration: 0.35, ease: 'power2.in' })
    gsap.to(cards.slice(1), {
      y: -36,
      duration: 0.4,
      ease: 'power3.inOut',
      onComplete: () => {
        cards.forEach((c, i) => {
          gsap.set(c, { x: 0, y: 0, autoAlpha: 1 })
          const t = $('[data-pl-id]', c)
          if (t) t.textContent = `INV-${invId - 2 + i}`
        })
        gsap.from(cards[2], { autoAlpha: 0, y: 14, duration: 0.3 })
        invId++
      },
    })
  }

  const NS = 'http://www.w3.org/2000/svg'
  const spawn = () => {
    shiftInbox()
    const r = document.createElementNS(NS, 'rect')
    r.setAttribute('width', '10')
    r.setAttribute('height', '10')
    r.setAttribute('fill', '#000')
    layer.appendChild(r)
    const exception = Math.random() < 0.18
    gsap
      .timeline({ onComplete: () => r.remove() })
      .to(r, { duration: 1.5, ease: 'none', motionPath: { path: '#pl-main', align: '#pl-main', alignOrigin: [0.5, 0.5] } })
      .call(() => flash(nodes[0]), [], 0.55)
      .call(() => flash(nodes[1]), [], 1.0)
      .call(() => flash(nodes[2]), [], 1.45)
      .to(r, { duration: 0.6, ease: 'power1.in', motionPath: { path: exception ? '#pl-down' : '#pl-up', align: exception ? '#pl-down' : '#pl-up', alignOrigin: [0.5, 0.5] } })
      .call(() => {
        if (exception) ops && (ops.textContent = String(++opsN))
        else posted && (posted.textContent = (++postedN).toLocaleString('en-US'))
      })
  }

  let timer: gsap.core.Tween | null = null
  const loop = () => {
    spawn()
    if (tput) gsap.to(tput, { attr: { width: 55 + Math.random() * 45 }, duration: 0.6, ease: 'power2.out' })
    timer = gsap.delayedCall(0.85, loop)
  }
  ScrollTrigger.create({
    trigger: svg,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (s) => {
      if (s.isActive && !timer) loop()
      else if (!s.isActive && timer) {
        timer.kill()
        timer = null
      }
    },
  })
}

/* ---------------- stack: packet drops through the layers ---------------- */
function stack() {
  const sec = $('[data-stack]')
  if (!sec) return
  const rows = $$('[data-stack-row]', sec)
  const details = $$('[data-stack-detail]', sec)
  const hdrs = $$('[data-stack-hdr]', sec)
  const packet = $('[data-stack-packet]', sec)
  let current = -1

  const activate = (idx: number) => {
    if (idx === current) return
    current = idx
    rows.forEach((r, i) => r.classList.toggle('is-active', i === idx))
    details.forEach((d, i) => d.classList.toggle('is-active', i === idx))
    hdrs.forEach((h, i) => {
      h.style.background = i <= idx ? '#fff' : 'transparent'
    })
    const row = rows[idx]
    if (packet && row) {
      const label = row.firstElementChild as HTMLElement
      gsap.to(packet, { y: row.offsetTop + label.offsetHeight / 2 - 8, duration: 0.45, ease: 'power3.out' })
    }
  }

  const mm = gsap.matchMedia()
  mm.add('(min-width: 1024px)', () => {
    activate(0)
    ScrollTrigger.create({
      trigger: sec,
      start: 'top top',
      end: `+=${rows.length * 45}%`,
      pin: $('[data-stack-pin]', sec),
      onUpdate: (s) => activate(Math.min(rows.length - 1, Math.floor(s.progress * rows.length))),
    })
  })
  mm.add('(max-width: 1023px)', () => {
    rows.forEach((r) =>
      ScrollTrigger.create({ trigger: r, start: 'top 65%', end: 'bottom 65%', toggleClass: 'is-active' }),
    )
  })
}

/* ---------------- project cards stack and recede ---------------- */
function cards() {
  const list = $$('[data-card]')
  list.forEach((card, i) => {
    ScrollTrigger.create({ trigger: card, start: 'top bottom', end: 'bottom top', toggleClass: 'is-live' })
    const draws = $$('[data-draw]', card)
    gsap.from(draws, {
      drawSVG: '0%',
      duration: 1.4,
      ease: 'power2.inOut',
      stagger: 0.06,
      scrollTrigger: { trigger: card, start: 'top 75%', once: true },
    })
    const next = list[i + 1]
    if (!next) return
    const shade = $('[data-card-shade]', card)
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      gsap
        .timeline({ scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top+=80', scrub: true } })
        .to(card, { scale: 0.92, ease: 'none' }, 0)
        .to(shade, { opacity: 0.45, ease: 'none' }, 0)
    })
  })
}

/* ---------------- contact headline rises with scroll ---------------- */
function contact() {
  const el = $('[data-split-scrub]')
  if (!el) return
  const s = SplitText.create(el, { type: 'words,chars', mask: 'chars', aria: 'none', charsClass: 'ch', wordsClass: 'wd' })
  gsap.from(s.chars, {
    yPercent: 100,
    ease: 'none',
    stagger: 0.06,
    scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 45%', scrub: true },
  })
}
