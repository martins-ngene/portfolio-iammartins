'use client'

import { useId, useRef, useState } from 'react'
import { principles } from '@/lib/content'

// Lightweight token colouring; avoids shipping a syntax highlighter.
const KW =
  /\b(const|export|return|if|new|func|defer|type|CREATE|TABLE|PRIMARY|KEY|DEFAULT|NOT|NULL|REFERENCES|CHECK|as|err|nil)\b/g

function highlight(line: string) {
  const comment = line.match(/(\/\/.*|--.*)$/)
  const code = comment ? line.slice(0, comment.index) : line
  const parts: React.ReactNode[] = []
  let last = 0
  const re = new RegExp(`('[^']*'|\\d+(?:\\.\\d+)?)|${KW.source}`, 'g')
  let m: RegExpExecArray | null
  while ((m = re.exec(code))) {
    if (m.index > last) parts.push(code.slice(last, m.index))
    parts.push(
      <span key={m.index} className={m[1] ? 'text-signal' : 'text-line'}>
        {m[0]}
      </span>,
    )
    last = m.index + m[0].length
  }
  parts.push(code.slice(last))
  if (comment) parts.push(<span key="c" className="text-chalk-dim/60 italic">{comment[0]}</span>)
  return parts
}

export function Principles() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const base = useId()

  const onKey = (e: React.KeyboardEvent) => {
    const n = principles.length
    let next = active
    if (e.key === 'ArrowRight') next = (active + 1) % n
    else if (e.key === 'ArrowLeft') next = (active - 1 + n) % n
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = n - 1
    else return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="overflow-hidden rounded-[var(--shape-xl)] border border-hair bg-cyanotype-deep">
      <div
        role="tablist"
        aria-label="Engineering principles"
        onKeyDown={onKey}
        className="flex overflow-x-auto border-b border-hair bg-drafting/40 [scrollbar-width:none]"
      >
        {principles.map((pr, i) => (
          <button
            key={pr.file}
            ref={(el) => {
              tabs.current[i] = el
            }}
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`relative min-h-12 shrink-0 border-r border-hair px-5 font-mono text-[0.8125rem] transition-colors duration-150 ${
              i === active ? 'bg-cyanotype-deep text-chalk' : 'text-chalk-dim hover:bg-drafting/60 hover:text-chalk'
            }`}
          >
            {pr.file}
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-0.5 origin-left bg-signal transition-transform duration-300 [transition-timing-function:var(--ease-emphasized)] ${
                i === active ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          </button>
        ))}
      </div>

      {principles.map((pr, idx) => (
        <div
          key={pr.file}
          role="tabpanel"
          id={`${base}-panel-${idx}`}
          aria-labelledby={`${base}-tab-${idx}`}
          hidden={idx !== active}
          tabIndex={0}
          className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
        >
          <div className="boot-fade p-6 sm:p-10" style={{ animationDelay: '0ms' }}>
            <h3 className="headline text-[clamp(1.75rem,3.5vw,2.75rem)] text-chalk">{pr.title}</h3>
            <p className="mt-4 max-w-[48ch] text-[1.0625rem] text-chalk-dim">{pr.body}</p>
          </div>
          <pre
            className="boot-fade overflow-x-auto border-t border-hair p-6 font-mono text-[0.8125rem] leading-[1.75] text-chalk sm:p-10 lg:border-t-0 lg:border-l"
            style={{ animationDelay: '60ms' }}
          >
            <code>
              {pr.code.split('\n').map((line, i) => (
                <span key={i} className="block">
                  <span aria-hidden="true" className="mr-5 inline-block w-5 text-right text-chalk-dim/40 select-none">
                    {i + 1}
                  </span>
                  {highlight(line)}
                </span>
              ))}
            </code>
          </pre>
        </div>
      ))}
    </div>
  )
}
