'use client'

import { useEffect, useRef } from 'react'
import { regions } from '@/lib/content'
import { LAND_B64, LAND_W, LAND_H } from '@/lib/land-mask'

/*
  Ordered-dither globe (4x4 Bayer) with real coastlines, routes out of Lagos,
  packets travelling the great-circle arcs, and measurement-style call-outs that
  track regions as the planet turns. Drag to spin it.
*/

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16)
const RAD = Math.PI / 180
const TILT = -0.38

function decodeLand() {
  const bin = atob(LAND_B64)
  const out = new Uint8Array(LAND_W * LAND_H)
  for (let i = 0; i < out.length; i++) out[i] = (bin.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1
  return out
}

type V3 = [number, number, number]
const toVec = (lat: number, lon: number): V3 => {
  const la = lat * RAD
  const lo = lon * RAD
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)]
}
// world -> view: spin around Y, then tilt around X
const toView = (v: V3, spin: number): V3 => {
  const cs = Math.cos(spin), ss = Math.sin(spin)
  const x = v[0] * cs + v[2] * ss
  const z1 = -v[0] * ss + v[2] * cs
  const ct = Math.cos(TILT), st = Math.sin(TILT)
  return [x, v[1] * ct - z1 * st, v[1] * st + z1 * ct]
}
const slerp = (a: V3, b: V3, t: number): V3 => {
  const d = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  const om = Math.acos(d)
  if (om < 1e-4) return a
  const s = Math.sin(om)
  const k1 = Math.sin((1 - t) * om) / s
  const k2 = Math.sin(t * om) / s
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2]
}

export function Globe() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const land = decodeLand()
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

    let w = 0, h = 0, R = 0, cell = 4, cx = 0, cy = 0
    // precomputed screen-space cells: x, y, nx, ny, nz, light, threshold
    let cells = new Float32Array(0)
    let n = 0
    let fg = '#0a0a0a', accent = '#ff4f00', bg = '#ffffff', muted = '#5e5e5e'
    let mono = 'monospace'

    let spin = -0.25 // start centred near Lagos
    let vel = 0.0
    const auto = 0.09
    let dragging = false
    let lastX = 0
    let raf = 0
    let running = false
    let visible = true
    let last = performance.now()
    let t = 0

    const origin = regions.find((r) => r.origin)!
    const ov = toVec(origin.lat, origin.lon)
    const routes = regions
      .filter((r) => !r.origin)
      .map((r, i) => ({ r, v: toVec(r.lat, r.lon), phase: i * 0.37, speed: 0.22 + (i % 3) * 0.07, base: 40 + i * 31 }))
    const latency = new Map(routes.map((x) => [x.r.id, x.base]))

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement)
      fg = cs.getPropertyValue('--fg').trim() || fg
      bg = cs.getPropertyValue('--bg').trim() || bg
      accent = cs.getPropertyValue('--accent').trim() || accent
      muted = cs.getPropertyValue('--muted').trim() || muted
      mono = (cs.getPropertyValue('--font-plex-mono').trim() || 'ui-monospace') + ', monospace'
    }

    const layout = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      R = Math.max(60, Math.min(w * 0.36, (h / 2 - 38) / 1.12))
      cell = R > 200 ? 4 : 3
      cx = w / 2
      cy = h / 2
      const L: V3 = [-0.55, 0.62, 0.56]
      const ln = Math.hypot(...L)
      const list: number[] = []
      for (let py = -R; py < R; py += cell) {
        for (let px = -R; px < R; px += cell) {
          const x = px + cell / 2
          const y = py + cell / 2
          const d2 = x * x + y * y
          if (d2 > R * R) continue
          const z = Math.sqrt(R * R - d2)
          const nx = x / R, ny = -y / R, nz = z / R
          const light = Math.max(0, (nx * L[0] + ny * L[1] + nz * L[2]) / ln)
          const i = Math.floor((px + R) / cell) & 3
          const j = Math.floor((py + R) / cell) & 3
          list.push(px, py, nx, ny, nz, light, BAYER[j * 4 + i])
        }
      }
      cells = new Float32Array(list)
      n = list.length / 7
    }

    const project = (v: V3): [number, number, number] => {
      const p = toView(v, spin)
      return [cx + p[0] * R, cy - p[1] * R, p[2]]
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const ct = Math.cos(-TILT), st = Math.sin(-TILT)
      const cs = Math.cos(-spin), ss = Math.sin(-spin)

      // --- dithered sphere ---
      ctx.fillStyle = fg
      ctx.beginPath()
      const s = cell - 1
      for (let k = 0; k < n; k++) {
        const o = k * 7
        const nx = cells[o + 2], ny = cells[o + 3], nz = cells[o + 4]
        // view -> world: undo tilt, then undo spin
        const y1 = ny * ct - nz * st
        const z1 = ny * st + nz * ct
        const wx = nx * cs + z1 * ss
        const wz = -nx * ss + z1 * cs
        const lat = Math.asin(Math.max(-1, Math.min(1, y1)))
        const lon = Math.atan2(wx, wz)
        const gx = Math.min(LAND_W - 1, ((lon / Math.PI + 1) * 0.5 * LAND_W) | 0)
        const gy = Math.min(LAND_H - 1, ((0.5 - lat / Math.PI) * LAND_H) | 0)
        const isLand = land[gy * LAND_W + gx]
        const light = cells[o + 5]
        // graticule every 20 degrees
        const latD = lat / RAD, lonD = lon / RAD
        const grid = Math.abs(((latD + 200) % 20) - 10) > 9.4 || Math.abs(((lonD + 200) % 20) - 10) > 9.5
        let v = isLand ? 0.22 + light * 0.85 : grid ? 0.28 : 0.04 + light * 0.1
        if (v > cells[o + 6]) ctx.rect(cx + cells[o], cy + cells[o + 1], s, s)
      }
      ctx.fill()

      // rim
      ctx.strokeStyle = muted
      ctx.globalAlpha = 0.35
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(cx, cy, R + 6, 0, Math.PI * 2)
      ctx.stroke()
      ctx.globalAlpha = 1

      // --- routes + packets ---
      const [ox, oy, oz] = project(ov)
      ctx.setLineDash([2, 4])
      for (const rt of routes) {
        ctx.beginPath()
        let started = false
        for (let i = 0; i <= 40; i++) {
          const tt = i / 40
          const p = slerp(ov, rt.v, tt)
          const lift = 1 + 0.18 * Math.sin(Math.PI * tt)
          const q = toView([p[0] * lift, p[1] * lift, p[2] * lift], spin)
          const sx = cx + q[0] * R, sy = cy - q[1] * R
          if (q[2] > -0.05) {
            if (!started) { ctx.moveTo(sx, sy); started = true } else ctx.lineTo(sx, sy)
          } else started = false
        }
        ctx.strokeStyle = fg
        ctx.globalAlpha = 0.45
        ctx.stroke()
      }
      ctx.setLineDash([])
      ctx.globalAlpha = 1
      for (const rt of routes) {
        const tt = (t * rt.speed + rt.phase) % 1
        const p = slerp(ov, rt.v, tt)
        const lift = 1 + 0.18 * Math.sin(Math.PI * tt)
        const q = toView([p[0] * lift, p[1] * lift, p[2] * lift], spin)
        if (q[2] < -0.05) continue
        ctx.fillStyle = accent
        ctx.fillRect(cx + q[0] * R - 3, cy - q[1] * R - 3, 6, 6)
      }

      // --- nodes ---
      const pts = routes.map((rt) => ({ id: rt.r.id, p: project(rt.v) }))
      pts.push({ id: origin.id, p: [ox, oy, oz] })
      for (const { p } of pts) {
        if (p[2] < 0) continue
        ctx.fillStyle = accent
        ctx.fillRect(p[0] - 4, p[1] - 4, 8, 8)
      }

      // --- measurement call-outs (the 3 most front-facing regions + origin) ---
      ctx.font = `${R > 230 ? 11 : 10}px ${mono}`
      const front: typeof pts = []
      for (const c of pts.filter((x) => x.p[2] > 0.25).sort((a, b) => b.p[2] - a.p[2])) {
        if (front.length >= (R > 200 ? 4 : 3)) break
        if (front.every((f) => Math.hypot(f.p[0] - c.p[0], f.p[1] - c.p[1]) > R * 0.45)) front.push(c)
      }
      for (const { id, p } of front) {
        const dx = p[0] - cx, dy = p[1] - cy
        const len = Math.hypot(dx, dy) || 1
        const ux = dx / len, uy = dy / len
        const ex = p[0] + ux * (R * 0.32) + (ux >= 0 ? 18 : -18)
        const ey = p[1] + uy * (R * 0.12) - 10
        // bracket box
        ctx.strokeStyle = fg
        ctx.lineWidth = 1
        const b = 9
        ctx.beginPath()
        for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          ctx.moveTo(p[0] + sx * b, p[1] + sy * (b - 4))
          ctx.lineTo(p[0] + sx * b, p[1] + sy * b)
          ctx.lineTo(p[0] + sx * (b - 4), p[1] + sy * b)
        }
        ctx.moveTo(p[0] + ux * b, p[1] + uy * b)
        ctx.lineTo(ex, ey)
        ctx.stroke()
        const ms = id === origin.id ? 'origin' : `${Math.round(latency.get(id) ?? 0)} ms`
        const l1 = id.toUpperCase()
        const tw = Math.max(ctx.measureText(l1).width, ctx.measureText(ms).width) + 14
        const bx = ux >= 0 ? ex : ex - tw
        ctx.fillStyle = bg
        ctx.fillRect(bx, ey - 15, tw, 34)
        ctx.strokeRect(bx + 0.5, ey - 14.5, tw - 1, 33)
        ctx.fillStyle = fg
        ctx.fillText(l1, bx + 7, ey - 1)
        ctx.fillStyle = id === origin.id ? accent : muted
        ctx.fillText(ms, bx + 7, ey + 13)
      }
    }

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      t += dt
      if (!dragging) {
        vel *= 0.95
        spin += (auto + vel) * dt
      }
      // jitter latencies like a live probe
      if (Math.random() < 0.15) {
        for (const rt of routes) latency.set(rt.r.id, rt.base + (Math.random() - 0.5) * 8)
      }
      draw()
      raf = requestAnimationFrame(frame)
    }
    let ready = false
    const start = () => {
      if (!ready || running || reduce || !visible || document.hidden) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const onDown = (e: PointerEvent) => {
      dragging = true
      lastX = e.clientX
      canvas.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - lastX
      lastX = e.clientX
      spin += dx / R
      vel = (dx / R) * 30
      if (reduce) draw()
    }
    const onUp = () => (dragging = false)
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)

    const ro = new ResizeObserver(() => {
      layout()
      draw()
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      visible ? start() : stop()
    })
    io.observe(canvas)
    const mo = new MutationObserver(() => {
      readColors()
      draw()
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)

    readColors()
    layout()
    draw()
    document.fonts?.ready.then(draw)
    // start spinning once the intro has had the main thread
    const startTimer = window.setTimeout(() => {
      ready = true
      start()
    }, 1400)

    return () => {
      clearTimeout(startTimer)
      stop()
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="A dithered globe showing routes from Lagos to cloud regions in Europe, North America, Asia and Australia, with packets moving along them."
      className="h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
    />
  )
}
