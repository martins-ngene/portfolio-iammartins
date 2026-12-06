'use client'

import { useState } from 'react'
import { Roll } from './btn-parts'

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      className="btn border border-black/40"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email)
          setCopied(true)
          window.setTimeout(() => setCopied(false), 2000)
        } catch {
          window.location.href = `mailto:${email}`
        }
      }}
    >
      <span aria-live="polite" className="contents">
        <Roll>{copied ? 'Copied' : 'Copy address'}</Roll>
      </span>
      <span className={`btn-check ${copied ? 'is-on' : ''}`} aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 8.5l3.2 3L13 5" />
        </svg>
      </span>
    </button>
  )
}
