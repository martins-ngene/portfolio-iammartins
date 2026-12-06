import { pipeline } from '@/lib/content'
import { ACCENT } from '@/lib/brand'

/* Inferact-style live system diagram, black line art on a signal-orange panel.
   lib/motion.ts runs the packet loop and ties "manual hours" to scroll progress. */
function Diagram() {
  const mono = { fontFamily: 'var(--font-jb-mono)' }
  return (
    <svg viewBox="0 0 720 440" className="h-auto w-full lg:h-full lg:max-h-full" role="img" aria-label="Invoice pipeline: invoices flow from an inbox through a webhook gateway, LLM validation and Postgres matching, then are either posted automatically or routed to the ops team as exceptions." style={mono}>
      <defs>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="#000" strokeWidth="1.2" />
        </pattern>
        <marker id="pa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8" fill="none" stroke="#000" strokeWidth="1.2" />
        </marker>
      </defs>
      <g fill="none" stroke="#000" strokeWidth="1.2">
        {/* metrics */}
        <rect x="20" y="20" width="230" height="128" rx="6" fill={ACCENT} />
        <text x="34" y="44" fontSize="11" fill="#000" stroke="none">MANUAL HOURS / WEEK</text>
        <text x="34" y="92" fontSize="40" fontWeight="800" fill="#000" stroke="none" data-pl-hours style={{ fontFamily: 'var(--font-jb-mono)', letterSpacing: '-0.04em' }}>25.0</text>
        <text x="34" y="116" fontSize="10" fill="#000" stroke="none">AUTO-RESOLVED</text>
        <rect x="130" y="108" width="104" height="9" />
        <rect x="131.5" y="109.5" width="40" height="6" fill="#000" stroke="none" data-pl-bar />
        <text x="34" y="136" fontSize="10" fill="#000" stroke="none">THROUGHPUT</text>
        <rect x="130" y="128" width="104" height="9" />
        <rect x="131.5" y="129.5" width="70" height="6" fill="#000" stroke="none" data-pl-tput />

        <text x="470" y="44" fontSize="11" fill="#000" stroke="none">invoice-pipeline.service</text>
        <text x="470" y="62" fontSize="11" fill="#000" stroke="none" data-pl-status>active (running)</text>

        {/* inbox */}
        <text x="20" y="226" fontSize="11" fill="#000" stroke="none">INBOX</text>
        <g data-pl-inbox>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(20 ${240 + i * 36})`}>
              <g data-pl-card>
              <rect width="150" height="30" rx="4" fill={ACCENT} />
              <rect x="8" y="9" width="12" height="12" />
              <text x="30" y="20" fontSize="11" fill="#000" stroke="none" data-pl-id>
                INV-{1042 + i}
              </text>
              </g>
            </g>
          ))}
        </g>

        {/* wires */}
        <path d="M170 291 H195" markerEnd="url(#pa)" />
        <path d="M235 291 H253" markerEnd="url(#pa)" />
        <path d="M375 291 H403" markerEnd="url(#pa)" />
        <path d="M525 291 H541" markerEnd="url(#pa)" />
        <path d="M565 269 V205 H602" markerEnd="url(#pa)" />
        <path d="M565 313 V385 H602" markerEnd="url(#pa)" />

        {/* gateway */}
        <circle cx="215" cy="291" r="19" fill="url(#hatch)" />
        <rect x="178" y="236" width="74" height="22" rx="4" fill={ACCENT} />
        <text x="188" y="251" fontSize="10" fill="#000" stroke="none">WEBHOOK</text>

        {/* validate */}
        <g data-pl-node="1">
          <rect x="255" y="252" width="120" height="78" rx="6" fill={ACCENT} data-pl-box />
          <text x="268" y="274" fontSize="11" fill="#000" stroke="none" data-pl-text>VALIDATE</text>
          <text x="268" y="290" fontSize="10" fill="#000" stroke="none" data-pl-text>llm → schema</text>
          <path d="M300 306 l5 -9 l5 9 l9 5 l-9 5 l-5 9 l-5 -9 l-9 -5 z" transform="translate(30 -6) scale(0.8)" data-pl-icon />
        </g>
        {/* match */}
        <g data-pl-node="2">
          <rect x="405" y="252" width="120" height="78" rx="6" fill={ACCENT} data-pl-box />
          <text x="418" y="274" fontSize="11" fill="#000" stroke="none" data-pl-text>MATCH</text>
          <text x="418" y="290" fontSize="10" fill="#000" stroke="none" data-pl-text>postgres</text>
          <g data-pl-icon>
            <ellipse cx="495" cy="301" rx="12" ry="4" />
            <path d="M483 301 v16 a12 4 0 0 0 24 0 v-16" />
          </g>
        </g>
        {/* route */}
        <g data-pl-node="3">
          <path d="M565 269 L587 291 L565 313 L543 291 Z" fill={ACCENT} data-pl-box />
          <text x="552" y="336" fontSize="10" fill="#000" stroke="none">ROUTE</text>
        </g>

        {/* outputs */}
        <g>
          <rect x="604" y="180" width="102" height="52" rx="6" fill={ACCENT} />
          <text x="614" y="200" fontSize="10" fill="#000" stroke="none">POSTED</text>
          <text x="614" y="222" fontSize="16" fontWeight="700" fill="#000" stroke="none" data-pl-posted>1,284</text>
        </g>
        <g>
          <rect x="604" y="360" width="102" height="52" rx="6" fill={ACCENT} strokeDasharray="4 3" />
          <text x="614" y="380" fontSize="10" fill="#000" stroke="none">TO OPS</text>
          <text x="614" y="402" fontSize="16" fontWeight="700" fill="#000" stroke="none" data-pl-ops>37</text>
        </g>
      </g>

      {/* packet motion paths (invisible) */}
      <path id="pl-main" d="M170 291 H543" fill="none" stroke="none" />
      <path id="pl-up" d="M565 269 V205 H604" fill="none" stroke="none" />
      <path id="pl-down" d="M565 313 V385 H604" fill="none" stroke="none" />
      <g data-pl-packets />
    </svg>
  )
}

export function Pipeline() {
  return (
    <section id="pipeline" data-pipeline aria-labelledby="pipeline-title" className="relative bg-bg">
      <div data-pipeline-pin className="wrap flex min-h-[100svh] flex-col justify-center gap-8 py-[clamp(4rem,8vw,6rem)] lg:h-[100svh] lg:min-h-[600px] lg:gap-[min(2rem,3svh)] lg:pt-[calc(var(--header-h)+min(1rem,2svh))] lg:pb-[min(2rem,3svh)]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label mb-4 text-muted lg:mb-[min(1rem,1.5svh)]" aria-hidden="true">
              <span className="text-accent">$</span> systemctl status invoice-pipeline
            </p>
            <h2 id="pipeline-title" data-split-scroll data-hide className="display text-[clamp(2rem,6vw,5.5rem)] lg:text-[clamp(1.9rem,min(4.2vw,7svh),5.2rem)]">
              {pipeline.title}
            </h2>
          </div>
          <p data-fade data-hide className="max-w-[46ch] text-muted lg:col-span-5">
            {pipeline.intro}
          </p>
        </div>

        <div className="grid gap-6 lg:min-h-0 lg:flex-1 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] lg:gap-10">
          <ol className="order-2 grid grid-cols-1 gap-0 sm:grid-cols-2 lg:order-1 lg:col-span-4 lg:grid-cols-1 lg:content-center">
            {pipeline.steps.map((s, i) => (
              <li key={s.k} data-pl-step className="border-t border-line py-4 lg:py-[min(1rem,1.6svh)] transition-opacity duration-300 lg:opacity-35 [&.is-active]:opacity-100">
                <div className="flex items-baseline gap-3">
                  <span className="label text-accent-ink">0{i + 1}</span>
                  <span className="title text-[1.6rem] lg:text-[clamp(1.25rem,3svh,1.6rem)]">{s.k}</span>
                </div>
                <p className="mt-2 max-w-[42ch] text-[0.95rem] text-muted lg:mt-1 lg:text-[clamp(0.8rem,1.75svh,0.95rem)]">{s.body}</p>
              </li>
            ))}
          </ol>
          <div data-fade data-hide className="order-1 flex items-center justify-center overflow-hidden rounded-[var(--shape-xl)] bg-accent p-3 text-black sm:p-6 lg:order-2 lg:col-span-8 lg:h-full lg:min-h-0 lg:p-[min(1.5rem,2.5svh)]">
            <Diagram />
          </div>
        </div>
      </div>
    </section>
  )
}
