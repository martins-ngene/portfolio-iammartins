/* Small presentational pieces for .btn: a label that rolls up on hover,
   and an out-arrow that exits and re-enters diagonally. Pure CSS (globals.css). */

export function Roll({ children }: { children: React.ReactNode }) {
  return (
    <span className="btn-roll">
      <span>{children}</span>
    </span>
  )
}

export function ArrowOut() {
  return (
    <span className="btn-arrow" aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 11L11 5M6 5h5v5" />
      </svg>
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 11L11 5M6 5h5v5" />
      </svg>
    </span>
  )
}

export function ArrowDown() {
  return (
    <span className="btn-arrow btn-arrow-down" aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M8 3v10M4 9l4 4 4-4" />
      </svg>
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M8 3v10M4 9l4 4 4-4" />
      </svg>
    </span>
  )
}
