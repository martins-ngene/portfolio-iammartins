'use client'

import { useEffect, useRef } from 'react'

/*
  Live blueprint of a small production system.
  Hosts are drawn as drafting symbols; packets (signal yellow) route between them.
  Occasionally a packet is dropped and retransmitted, like TCP does.
  The pointer joins the network as a host; a click or tap sends a request from it.
*/

type Kind = 'client' | 'edge' | 'svc' | 'store' | 'queue' | 'ai'
type HostDef = { id: string; label: string; kind: Kind; d: [number, number]; m: [number, number] }

// d = desktop position, m = mobile position (fractions of canvas)
const HOSTS: HostDef[] = [
  { id: 'client', label: 'client', kind: 'client', d: [0.46, 0.16], m: [0.08, 0.14] },
  { id: 'edge', label: 'edge / cdn', kind: 'edge', d: [0.6, 0.12], m: [0.36, 0.04] },
  { id: 'lb', label: 'lb', kind: 'edge', d: [0.72, 0.26], m: [0.64, 0.2] },
  { id: 'api1', label: 'api-1', kind: 'svc', d: [0.66, 0.44], m: [0.4, 0.42] },
  { id: 'api2', label: 'api-2', kind: 'svc', d: [0.84, 0.42], m: [0.78, 0.44] },
  { id: 'cache', label: 'redis', kind: 'store', d: [0.92, 0.2], m: [0.82, 0.0] },
  { id: 'queue', label: 'queue', kind: 'queue', d: [0.76, 0.62], m: [0.56, 0.7] },
  { id: 'worker', label: 'worker', kind: 'svc', d: [0.9, 0.7], m: [0.82, 0.86] },
  { id: 'db', label: 'postgres', kind: 'store', d: [0.6, 0.7], m: [0.1, 0.64] },
  { id: 'llm', label: 'llm', kind: 'ai', d: [0.95, 0.88], m: [0.3, 0.96] },
]

const EDGES: [string, string][] = [
  ['client', 'edge'],
  ['edge', 'lb'],
  ['lb', 'api1'],
  ['lb', 'api2'],
  ['lb', 'cache'],
  ['api2', 'cache'],
  ['api1', 'db'],
  ['api1', 'queue'],
  ['api2', 'queue'],
  ['queue', 'worker'],
  ['worker', 'llm'],
  ['worker', 'db'],
]

const ROUTES: string[][] = [
  ['client', 'edge', 'lb', 'api1', 'db'],
  ['client', 'edge', 'lb', 'api2', 'cache'],
  ['api1', 'queue', 'worker', 'llm'],
  ['llm', 'worker', 'db'],
  ['api2', 'queue', 'worker', 'db'],
  ['db', 'api1', 'lb', 'edge', 'client'],
]

const REQUESTS = ['GET /v1/bookings', 'POST /invoices', 'SYN', 'query { flights }', 'PUT /pax/42', 'ACK']

type Host = HostDef & { x: number; y: number; pulse: number }
type Packet = {
  path: Host[]
  seg: number
  t: number
  speed: number
  trail: { x: number; y: number }[]
  label?: string
  drop: boolean
  dropped: number // >0 while showing a drop marker
  from: 'sys' | 'you'
}

const SIGNAL = '#f5c04a'
const FAULT = '#ff7d6e'
const LINE = 'rgba(127,166,207,'
const CHALK = 'rgba(230,237,245,'

export function NetworkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let mobile = false
    let hosts: Host[] = []
    let byId = new Map<string, Host>()
    const packets: Packet[] = []
    const you: Host = { id: 'you', label: 'you', kind: 'client', d: [0, 0], m: [0, 0], x: -999, y: -999, pulse: 0 }
    let youActive = false
    let running = false
    let visible = true
    let raf = 0
    let last = performance.now()
    let spawnClock = 0
    let fontReady = false
    const mono = (getComputedStyle(document.documentElement).getPropertyValue('--font-plex-mono').trim() || 'ui-monospace') + ', monospace'

    const layout = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      mobile = w < 768
      const prev = new Map(hosts.map((x) => [x.id, x.pulse]))
      hosts = HOSTS.map((def) => {
        const [fx, fy] = mobile ? def.m : def.d
        // keep the mobile network in the upper band, above the headline
        const y = mobile ? 80 + fy * Math.min(h * 0.24, 240) : fy * h
        return { ...def, x: fx * w, y, pulse: prev.get(def.id) ?? 0 }
      })
      byId = new Map(hosts.map((x) => [x.id, x]))
    }

    const makePacket = (ids: string[], from: Packet['from'], label?: string): Packet | null => {
      const path = ids.map((id) => (id === 'you' ? you : byId.get(id))).filter(Boolean) as Host[]
      if (path.length < 2) return null
      return {
        path,
        seg: 0,
        t: 0,
        speed: 110 + Math.random() * 80,
        trail: [],
        label,
        drop: from === 'sys' && Math.random() < 0.08,
        dropped: 0,
        from,
      }
    }

    const spawn = () => {
      const route = ROUTES[(Math.random() * ROUTES.length) | 0]
      const p = makePacket(route, 'sys', Math.random() < 0.25 ? REQUESTS[(Math.random() * REQUESTS.length) | 0] : undefined)
      if (p) packets.push(p)
    }

    const nearest = (x: number, y: number, n: number) =>
      [...hosts].sort((a, b) => (a.x - x) ** 2 + (a.y - y) ** 2 - ((b.x - x) ** 2 + (b.y - y) ** 2)).slice(0, n)

    // ---------- drawing ----------
    const drawSymbol = (n: Host) => {
      const s = mobile ? 7 : 9
      ctx.lineWidth = 1
      ctx.strokeStyle = LINE + '0.9)'
      ctx.fillStyle = 'rgba(15,42,68,0.92)'
      ctx.beginPath()
      switch (n.kind) {
        case 'store': {
          // cylinder
          ctx.ellipse(n.x, n.y - s * 0.6, s, s * 0.35, 0, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()
          ctx.beginPath()
          ctx.moveTo(n.x - s, n.y - s * 0.6)
          ctx.lineTo(n.x - s, n.y + s * 0.6)
          ctx.ellipse(n.x, n.y + s * 0.6, s, s * 0.35, 0, Math.PI, 0, true)
          ctx.lineTo(n.x + s, n.y - s * 0.6)
          ctx.stroke()
          break
        }
        case 'queue': {
          ctx.rect(n.x - s * 1.4, n.y - s * 0.6, s * 2.8, s * 1.2)
          ctx.fill()
          ctx.stroke()
          for (let i = 1; i < 4; i++) {
            ctx.moveTo(n.x - s * 1.4 + (s * 2.8 * i) / 4, n.y - s * 0.6)
            ctx.lineTo(n.x - s * 1.4 + (s * 2.8 * i) / 4, n.y + s * 0.6)
          }
          ctx.stroke()
          break
        }
        case 'edge': {
          ctx.moveTo(n.x, n.y - s)
          ctx.lineTo(n.x + s, n.y)
          ctx.lineTo(n.x, n.y + s)
          ctx.lineTo(n.x - s, n.y)
          ctx.closePath()
          ctx.fill()
          ctx.stroke()
          break
        }
        case 'ai': {
          for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 3) * i + Math.PI / 6
            const px = n.x + Math.cos(a) * s
            const py = n.y + Math.sin(a) * s
            if (i === 0) ctx.moveTo(px, py)
            else ctx.lineTo(px, py)
          }
          ctx.closePath()
          ctx.fill()
          ctx.stroke()
          break
        }
        case 'client': {
          ctx.arc(n.x, n.y, s * 0.8, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()
          break
        }
        default: {
          ctx.rect(n.x - s, n.y - s, s * 2, s * 2)
          ctx.fill()
          ctx.stroke()
          // drafting corner ticks
          ctx.beginPath()
          const k = s + 4
          for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
            ctx.moveTo(n.x + sx * k, n.y + sy * (k - 3))
            ctx.lineTo(n.x + sx * k, n.y + sy * k)
            ctx.lineTo(n.x + sx * (k - 3), n.y + sy * k)
          }
          ctx.strokeStyle = LINE + '0.5)'
          ctx.stroke()
        }
      }
      if (n.pulse > 0) {
        ctx.beginPath()
        ctx.strokeStyle = `rgba(245,192,74,${n.pulse * 0.7})`
        ctx.arc(n.x, n.y, s + (1 - n.pulse) * 22, 0, Math.PI * 2)
        ctx.stroke()
      }
      if (fontReady) {
        ctx.fillStyle = CHALK + '0.62)'
        ctx.fillText(n.label, n.x + s + 7, n.y - s - 2)
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.font = `${mobile ? 10 : 11}px ${mono}`

      // links
      ctx.setLineDash([3, 5])
      ctx.lineWidth = 1
      ctx.strokeStyle = LINE + '0.38)'
      ctx.beginPath()
      for (const [a, b] of EDGES) {
        const A = byId.get(a)!
        const B = byId.get(b)!
        ctx.moveTo(A.x, A.y)
        ctx.lineTo(B.x, B.y)
      }
      ctx.stroke()

      if (youActive) {
        ctx.strokeStyle = 'rgba(245,192,74,0.35)'
        ctx.beginPath()
        for (const n of nearest(you.x, you.y, 2)) {
          ctx.moveTo(you.x, you.y)
          ctx.lineTo(n.x, n.y)
        }
        ctx.stroke()
      }
      ctx.setLineDash([])

      for (const n of hosts) drawSymbol(n)

      if (youActive) {
        ctx.strokeStyle = SIGNAL
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(you.x, you.y, 6, 0, Math.PI * 2)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(you.x - 12, you.y)
        ctx.lineTo(you.x - 8, you.y)
        ctx.moveTo(you.x + 8, you.y)
        ctx.lineTo(you.x + 12, you.y)
        ctx.moveTo(you.x, you.y - 12)
        ctx.lineTo(you.x, you.y - 8)
        ctx.moveTo(you.x, you.y + 8)
        ctx.lineTo(you.x, you.y + 12)
        ctx.stroke()
        if (fontReady) {
          ctx.fillStyle = 'rgba(245,192,74,0.9)'
          ctx.fillText('you, click to send', you.x + 14, you.y - 10)
        }
      }

      // packets
      for (const p of packets) {
        const A = p.path[p.seg]
        const B = p.path[p.seg + 1]
        if (!B) continue
        const x = A.x + (B.x - A.x) * p.t
        const y = A.y + (B.y - A.y) * p.t
        if (p.dropped > 0) {
          ctx.strokeStyle = `rgba(255,125,110,${p.dropped})`
          ctx.lineWidth = 1.5
          ctx.beginPath()
          ctx.moveTo(x - 4, y - 4)
          ctx.lineTo(x + 4, y + 4)
          ctx.moveTo(x + 4, y - 4)
          ctx.lineTo(x - 4, y + 4)
          ctx.stroke()
          if (fontReady) {
            ctx.fillStyle = `rgba(255,125,110,${p.dropped})`
            ctx.fillText('retransmit', x + 8, y + 14)
          }
          continue
        }
        // trail
        for (let i = 0; i < p.trail.length; i++) {
          const q = p.trail[i]
          ctx.fillStyle = `rgba(245,192,74,${(i / p.trail.length) * 0.45})`
          ctx.fillRect(q.x - 1, q.y - 1, 2, 2)
        }
        ctx.fillStyle = p.from === 'you' ? '#fff3cf' : SIGNAL
        ctx.beginPath()
        ctx.arc(x, y, p.from === 'you' ? 3.5 : 2.6, 0, Math.PI * 2)
        ctx.fill()
        if (p.label && fontReady) {
          ctx.fillStyle = 'rgba(245,192,74,0.85)'
          ctx.fillText(p.label, x + 8, y - 6)
        }
      }
    }

    // ---------- simulation ----------
    const step = (dt: number) => {
      spawnClock -= dt
      const cap = mobile ? 7 : 14
      if (spawnClock <= 0 && packets.length < cap) {
        spawn()
        spawnClock = 0.45 + Math.random() * 0.6
      }
      for (const n of hosts) n.pulse = Math.max(0, n.pulse - dt * 1.6)

      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i]
        if (p.dropped > 0) {
          p.dropped -= dt * 1.2
          if (p.dropped <= 0) {
            // retransmit from the start of the current hop
            p.t = 0
            p.drop = false
            p.trail.length = 0
          }
          continue
        }
        const A = p.path[p.seg]
        const B = p.path[p.seg + 1]
        const len = Math.hypot(B.x - A.x, B.y - A.y) || 1
        p.t += (p.speed * dt) / len
        const x = A.x + (B.x - A.x) * Math.min(p.t, 1)
        const y = A.y + (B.y - A.y) * Math.min(p.t, 1)
        p.trail.push({ x, y })
        if (p.trail.length > 14) p.trail.shift()
        if (p.drop && p.t > 0.55) {
          p.dropped = 1
          continue
        }
        if (p.t >= 1) {
          B.pulse = 1
          p.seg++
          p.t = 0
          if (p.seg >= p.path.length - 1) packets.splice(i, 1)
        }
      }
    }

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      step(dt)
      draw()
      raf = requestAnimationFrame(frame)
    }

    const start = () => {
      if (running || reduce || !visible || document.hidden) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    // ---------- events ----------
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = canvas.getBoundingClientRect()
      you.x = e.clientX - r.left
      you.y = e.clientY - r.top
      youActive = you.y > 0 && you.y < r.height
    }
    const onLeave = () => {
      youActive = false
    }
    const onDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('a,button,input,label')) return
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      if (y < 0 || y > r.height) return
      you.x = x
      you.y = y
      if (e.pointerType !== 'mouse') youActive = true
      const first = nearest(x, y, 1)[0]
      const tails = ROUTES.filter((rt) => rt[0] === 'client')
      const tail = tails[(Math.random() * tails.length) | 0].slice(1)
      const ids = ['you', first.id, ...tail.filter((id) => id !== first.id)]
      const p = makePacket(ids, 'you', REQUESTS[(Math.random() * REQUESTS.length) | 0])
      if (p) packets.push(p)
      if (reduce) draw()
      if (e.pointerType !== 'mouse') {
        window.setTimeout(() => (youActive = false), 2400)
      }
    }

    const host = canvas.parentElement as HTMLElement
    host.addEventListener('pointermove', onMove, { passive: true })
    host.addEventListener('pointerleave', onLeave)
    host.addEventListener('pointerdown', onDown)

    const ro = new ResizeObserver(() => {
      layout()
      draw()
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)

    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)

    layout()
    document.fonts?.ready.then(() => {
      fontReady = true
      draw()
    })

    if (reduce) {
      // A still frame with packets frozen mid-route
      for (let i = 0; i < 6; i++) spawn()
      for (const p of packets) p.t = 0.3 + Math.random() * 0.4
      fontReady = true
      draw()
    } else {
      // Pre-warm so the network is busy from the first frame
      for (let i = 0; i < 40; i++) step(0.12)
      start()
    }

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      host.removeEventListener('pointerdown', onDown)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}
