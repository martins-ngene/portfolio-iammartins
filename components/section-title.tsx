type Props = {
  id: string
  command: string
  title: string
  lede?: string
  invert?: boolean
}

/* Shell prompt (the command that would print this section) + split-reveal display title */
export function SectionTitle({ id, command, title, lede, invert }: Props) {
  return (
    <header className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <p className={`label mb-5 ${invert ? 'text-white/60' : 'text-muted'}`} aria-hidden="true">
          <span className="text-accent">$</span> {command}
        </p>
        <h2 id={id} data-split-scroll data-hide className="display text-[clamp(2.4rem,6.6vw,7.4rem)]">
          {title}
        </h2>
      </div>
      {lede && (
        <p data-fade data-hide className={`max-w-[44ch] text-[1.0625rem] lg:col-span-4 lg:pb-3 ${invert ? 'text-white/70' : 'text-muted'}`}>
          {lede}
        </p>
      )}
    </header>
  )
}
