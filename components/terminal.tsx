'use client'

import { useEffect, useRef, useState } from 'react'
import { site, socials, projects, layers } from '@/lib/content'

type Line = { kind: 'in' | 'out' | 'err'; text: string; href?: string }

const PROMPT = 'guest@iammartins:~$'

const HELP: Line[] = [
  { kind: 'out', text: 'whoami      who you are talking to' },
  { kind: 'out', text: 'contact     how to reach me' },
  { kind: 'out', text: 'projects    what I have built' },
  { kind: 'out', text: 'stack       the layers I work in' },
  { kind: 'out', text: 'social      where else I am' },
  { kind: 'out', text: 'clear       clear the screen' },
]

function run(raw: string): Line[] | 'clear' {
  const cmd = raw.trim().toLowerCase()
  if (!cmd) return []
  if (cmd === 'clear') return 'clear'
  if (cmd === 'help' || cmd === '?' || cmd === 'ls') return HELP
  if (cmd === 'whoami')
    return [
      { kind: 'out', text: `${site.name}, ${site.role.toLowerCase()}.` },
      { kind: 'out', text: 'Distributed systems, applied AI and automation.' },
      { kind: 'out', text: site.location },
    ]
  if (cmd === 'contact' || cmd === 'email' || cmd === 'mail')
    return [{ kind: 'out', text: site.email, href: `mailto:${site.email}` }]
  if (cmd === 'projects')
    return projects.map((p) => ({ kind: 'out' as const, text: `${p.name.padEnd(16)}${p.oneLiner}` }))
  if (cmd === 'stack')
    return layers.map((l, i) => ({ kind: 'out' as const, text: `L${layers.length - i}  ${l.name}` }))
  if (cmd === 'social' || cmd === 'links')
    return socials.map((s) => ({ kind: 'out' as const, text: `${s.label.padEnd(10)}${s.handle}`, href: s.href }))
  if (cmd.startsWith('sudo'))
    return [
      { kind: 'out', text: 'Permission granted. Opening a channel.' },
      { kind: 'out', text: site.email, href: `mailto:${site.email}?subject=Let%27s%20talk` },
    ]
  if (cmd.startsWith('rm ')) return [{ kind: 'err', text: 'rm: refusing to run. This system fails closed.' }]
  return [{ kind: 'err', text: `${cmd.split(' ')[0]}: command not found. Type help to see what works.` }]
}

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { kind: 'out', text: 'Type help, or try whoami, projects, contact.' },
  ])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [hIdx, setHIdx] = useState(-1)
  const input = useRef<HTMLInputElement>(null)
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight })
  }, [lines])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const out = run(value)
    if (out === 'clear') setLines([])
    else setLines((l) => [...l, { kind: 'in', text: value }, ...out])
    if (value.trim()) setHistory((h) => [value, ...h].slice(0, 20))
    setHIdx(-1)
    setValue('')
  }

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault()
      const n = Math.min(hIdx + 1, history.length - 1)
      setHIdx(n)
      setValue(history[n])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const n = hIdx - 1
      setHIdx(n)
      setValue(n >= 0 ? history[n] : '')
    }
  }

  return (
    <div
      className="flex h-[22rem] flex-col overflow-hidden rounded-[var(--shape-lg)] border border-hair bg-cyanotype-deep font-mono text-[0.8125rem] shadow-[0_0_0_6px_color-mix(in_oklab,var(--drafting)_45%,transparent)]"
      onClick={() => input.current?.focus({ preventScroll: true })}
    >
      <div className="flex items-center gap-2 border-b border-hair px-4 py-3 text-chalk-dim" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full border border-line/60" />
        <span className="h-2.5 w-2.5 rounded-full border border-line/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-signal" />
        <span className="ml-3">ssh guest@iammartins.com</span>
      </div>
      <div ref={scroller} className="flex-1 overflow-y-auto px-4 py-4 leading-relaxed" role="log" aria-live="polite">
        {lines.map((l, i) =>
          l.kind === 'in' ? (
            <p key={i} className="text-chalk">
              <span className="text-signal">{PROMPT}</span> {l.text}
            </p>
          ) : (
            <p key={i} className={`whitespace-pre-wrap ${l.kind === 'err' ? 'text-fault' : 'text-chalk-dim'}`}>
              {l.href ? (
                <a href={l.href} className="link-u text-signal" {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>
                  {l.text}
                </a>
              ) : (
                l.text
              )}
            </p>
          ),
        )}
        <form onSubmit={submit} className="flex items-center gap-2">
          <label htmlFor="term-in" className="shrink-0 text-signal">
            {PROMPT}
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
            className="min-w-0 flex-1 bg-transparent text-[16px] text-chalk caret-signal outline-none sm:text-[0.8125rem]"
          />
        </form>
      </div>
    </div>
  )
}
