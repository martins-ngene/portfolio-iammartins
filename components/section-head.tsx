type Props = {
  id: string
  command: string
  title: string
  lede?: string
}

/* The prompt line is the subject's own vernacular: the command that would print this section. */
export function SectionHead({ id, command, title, lede }: Props) {
  return (
    <header className="grid gap-0 border-b border-hair pb-10 md:grid-cols-[12rem_1fr] md:gap-0">
      <span className="hidden md:block" aria-hidden="true" />
      <div className="md:pl-12">
        <p className="mb-4 font-mono text-[0.8125rem] break-words text-line" aria-hidden="true">
          <span className="text-signal">$ </span>
          {command}
        </p>
        <h2 id={id} className="display text-[clamp(2.75rem,7vw,6rem)] text-chalk">
          {title}
        </h2>
        {lede && <p className="mt-5 max-w-[56ch] text-[1.0625rem] text-chalk-dim">{lede}</p>}
      </div>
    </header>
  )
}
