'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { createShell, type Line } from '@/lib/shell'
import { applyTheme } from '@/lib/theme'

const WELCOME: Line[] = [
  { kind: 'dim', text: 'Martins OS 6.0 LTS (GNU/Linux 6.12.0-martins x86_64)' },
  { kind: 'out', text: 'Type help, or try: ls, cat README.md, neofetch, ping eu-central-1, git log --oneline' },
]

export function Terminal() {
  const [lines, setLines] = useState<Line[]>(WELCOME)
  const [value, setValue] = useState('')
  const [busy, setBusy] = useState(false)
  const [prompt, setPrompt] = useState('guest@iammartins:~$')
  const [hIdx, setHIdx] = useState(-1)
  const input = useRef<HTMLInputElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const interrupt = useRef<(() => void) | null>(null)

  const shell = useMemo(
    () =>
      createShell({
        print: (ls) => setLines((prev) => [...prev, ...ls].slice(-400)),
        clear: () => setLines([]),
        open: (url) => {
          if (url.startsWith('mailto:')) window.location.href = url
          else window.open(url, '_blank', 'noopener')
        },
        setTheme: (t) => {
          const r = input.current?.getBoundingClientRect()
          return applyTheme(t, r ? { x: r.left + 40, y: r.top + r.height / 2 } : undefined)
        },
        sleep: (ms) =>
          new Promise<boolean>((resolve) => {
            const id = window.setTimeout(() => {
              interrupt.current = null
              resolve(true)
            }, ms)
            interrupt.current = () => {
              clearTimeout(id)
              interrupt.current = null
              resolve(false)
            }
          }),
      }),
    [],
  )

  useEffect(() => {
    const el = scroller.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines, busy])

  // The log only takes over wheel/touch scrolling when it actually overflows.
  // Otherwise it stays out of the way so the page (and Lenis) scroll straight over it.
  const [overflows, setOverflows] = useState(false)
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const check = () => setOverflows(el.scrollHeight > el.clientHeight + 1)
    check()
    const ro = new ResizeObserver(check)
    ro.observe(el)
    return () => ro.disconnect()
  }, [lines])

  // Touch: Android Chrome latches a swipe to the log and won't hand it to the page,
  // even when the log is at its end. So on touch screens the log is never a native
  // scroller. We scroll it by hand only while it can move in the swipe's direction,
  // and otherwise leave the swipe alone so the page scrolls natively, with momentum.
  const [coarse, setCoarse] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)')
    const on = () => setCoarse(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  useEffect(() => {
    const el = scroller.current
    if (!el || !coarse) return
    let startX = 0, startY = 0, lastY = 0, lastT = 0, v = 0, raf = 0
    let mode: 'idle' | 'log' | 'page' = 'idle'
    const max = () => el.scrollHeight - el.clientHeight
    const canScroll = (dy: number) => (dy > 0 ? el.scrollTop < max() - 1 : el.scrollTop > 0)
    const onStart = (e: TouchEvent) => {
      cancelAnimationFrame(raf)
      const t = e.touches[0]
      startX = t.clientX
      startY = lastY = t.clientY
      lastT = e.timeStamp
      v = 0
      mode = 'idle'
    }
    const onMove = (e: TouchEvent) => {
      if (e.touches.length > 1 || mode === 'page') return
      const t = e.touches[0]
      if (mode === 'idle') {
        const dx = t.clientX - startX, dy = t.clientY - startY
        if (Math.abs(dy) < 4 || Math.abs(dx) > Math.abs(dy)) return
        // finger up (dy < 0) means scrolling the content down
        mode = canScroll(-dy) ? 'log' : 'page'
        if (mode === 'page') return
        lastY = startY
      }
      const step = lastY - t.clientY
      const dt = Math.max(1, e.timeStamp - lastT)
      v = 0.8 * (step / dt) + 0.2 * v
      lastY = t.clientY
      lastT = e.timeStamp
      if (e.cancelable) e.preventDefault()
      el.scrollTop += step
    }
    const onEnd = () => {
      if (mode !== 'log') return
      mode = 'idle'
      let vel = v * 16 // px per frame
      const glide = () => {
        if (Math.abs(vel) < 0.5 || !canScroll(vel)) return
        el.scrollTop += vel
        vel *= 0.95
        raf = requestAnimationFrame(glide)
      }
      raf = requestAnimationFrame(glide)
    }
    el.addEventListener('touchstart', onStart, { passive: true })
    el.addEventListener('touchmove', onMove, { passive: false })
    el.addEventListener('touchend', onEnd, { passive: true })
    el.addEventListener('touchcancel', onEnd, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('touchstart', onStart)
      el.removeEventListener('touchmove', onMove)
      el.removeEventListener('touchend', onEnd)
      el.removeEventListener('touchcancel', onEnd)
    }
  }, [coarse])

  const nativeScroll = overflows && !coarse

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (busy) return
    const cmd = value
    setValue('')
    setHIdx(-1)
    setBusy(true)
    await shell.exec(cmd)
    setPrompt(shell.prompt())
    setBusy(false)
    requestAnimationFrame(() => input.current?.focus({ preventScroll: true }))
  }

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const hist = shell.history
    if (e.ctrlKey && e.key.toLowerCase() === 'c') {
      e.preventDefault()
      if (interrupt.current) interrupt.current()
      else {
        setLines((l) => [...l, { kind: 'in', text: value + '^C', cwd: prompt.split(':')[1]?.replace(/\$$/, '') }])
        setValue('')
      }
      return
    }
    if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault()
      setLines([])
      return
    }
    if (e.key === 'Tab') {
      e.preventDefault()
      const { value: v, options } = shell.complete(value)
      setValue(v)
      if (options.length > 1) setLines((l) => [...l, { kind: 'in', text: value, cwd: prompt.split(':')[1]?.replace(/\$$/, '') }, { kind: 'dim', text: options.join('   ') }])
      return
    }
    if (e.key === 'ArrowUp' && hist.length) {
      e.preventDefault()
      const n = Math.min(hIdx + 1, hist.length - 1)
      setHIdx(n)
      setValue(hist[hist.length - 1 - n])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const n = hIdx - 1
      setHIdx(n)
      setValue(n >= 0 ? hist[hist.length - 1 - n] : '')
    }
  }

  const color = (k: Line['kind']) =>
    k === 'err' ? 'text-[#ff7d6e]' : k === 'ok' ? 'text-accent' : k === 'dim' ? 'text-white/45' : 'text-white/80'

  return (
    <div
      className="flex h-[26rem] flex-col overflow-hidden rounded-[var(--shape-lg)] border border-white/12 bg-black font-mono text-[0.8125rem] text-white sm:h-[30rem]"
      onClick={() => {
        if (!window.getSelection()?.toString()) input.current?.focus({ preventScroll: true })
      }}
    >
      <div className="flex items-center gap-2 border-b border-white/12 px-4 py-3 text-white/60" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full border border-white/40" />
        <span className="h-2.5 w-2.5 rounded-full border border-white/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
        <span className="ml-3 truncate">guest@iammartins: bash</span>
        <span className="ml-auto hidden sm:inline">Tab completes, Ctrl+C stops</span>
      </div>
      <div
        ref={scroller}
        data-lenis-prevent={nativeScroll || undefined}
        className={`flex-1 px-4 py-4 leading-relaxed ${nativeScroll ? 'overflow-y-auto' : 'overflow-hidden'}`}
        role="log"
        aria-live="polite"
      >
        {lines.map((l, i) =>
          l.kind === 'in' ? (
            <p key={i} className="whitespace-pre-wrap break-words text-white">
              <span className="text-accent">guest@iammartins</span>
              <span className="text-white/50">:</span>
              <span className="text-[#8ab4f8]">{l.cwd ?? '~'}</span>
              <span className="text-white/50">$</span> {l.text}
            </p>
          ) : (
            <p key={i} className={`whitespace-pre-wrap break-words ${color(l.kind)}`}>
              {l.href ? (
                <a
                  href={l.href}
                  className="underline underline-offset-4"
                  {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
                >
                  {l.text}
                </a>
              ) : (
                l.text || ' '
              )}
            </p>
          ),
        )}
        <form onSubmit={submit} className={`flex items-center gap-2 ${busy ? 'opacity-0' : ''}`}>
          <label htmlFor="term-in" className="shrink-0">
            <span className="text-accent">guest@iammartins</span>
            <span className="text-white/50">:</span>
            <span className="text-[#8ab4f8]">{prompt.split(':')[1]?.replace(/\$$/, '')}</span>
            <span className="text-white/50">$</span>
            <span className="sr-only"> Terminal command</span>
          </label>
          <input
            id="term-in"
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKey}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            aria-describedby="term-help"
            className="min-w-0 flex-1 bg-transparent text-[16px] text-white caret-accent outline-none sm:text-[0.8125rem]"
          />
        </form>
        <span id="term-help" className="sr-only">
          A simulated bash shell. Type help for commands. Tab completes, arrow keys browse history.
        </span>
      </div>
      {/* quick commands for touch users */}
      <div className="flex gap-2 overflow-x-auto border-t border-white/12 px-3 py-2 [scrollbar-width:none]">
        {['help', 'ls', 'neofetch', 'git log --oneline', 'ping eu-central-1', 'cat contact.txt', 'sudo hire martins'].map((c) => (
          <button
            key={c}
            type="button"
            disabled={busy}
            onClick={async (e) => {
              e.stopPropagation()
              if (busy) return
              setBusy(true)
              await shell.exec(c)
              setPrompt(shell.prompt())
              setBusy(false)
            }}
            className="min-h-9 shrink-0 rounded-full border border-white/20 px-3 text-[0.75rem] text-white/80 hover:bg-white/10"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
