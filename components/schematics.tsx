/* Static line-art schematics for each project. A dash of signal runs along the
   main flow path when the project is hovered or focused (or always on touch). */

type BoxProps = { x: number; y: number; w: number; h?: number; label: string; sub?: string; tone?: 'signal' | 'fault' }

function Box({ x, y, w, h = 46, label, sub, tone }: BoxProps) {
  const stroke = tone === 'signal' ? 'var(--signal)' : tone === 'fault' ? 'var(--fault)' : 'var(--line)'
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill="var(--cyanotype)" stroke={stroke} />
      <text x={x + 12} y={y + (sub ? 20 : 28)} className="fill-chalk" fontSize="12">
        {label}
      </text>
      {sub && (
        <text x={x + 12} y={y + 36} className="fill-chalk-dim" fontSize="10.5">
          {sub}
        </text>
      )}
    </g>
  )
}

const Wire = ({ d, dashed }: { d: string; dashed?: boolean }) => (
  <path d={d} fill="none" stroke="var(--line)" strokeOpacity={0.7} strokeDasharray={dashed ? '3 5' : undefined} markerEnd="url(#arrow)" />
)

const Flow = ({ d }: { d: string }) => <path d={d} className="flow" fill="none" stroke="var(--signal)" strokeWidth={2.5} strokeLinecap="round" />

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 480 270" role="img" aria-label={title} className="h-auto w-full font-mono">
      {children}
    </svg>
  )
}

export function Schematic({ slug }: { slug: string }) {
  if (slug === 'connectrank') {
    return (
      <Frame title="ConnectRank data flow: CSV is embedded, indexed in memory with a 30 minute TTL, and returned as ranked targets. Nothing is written to disk.">
        <Box x={14} y={112} w={118} label="Connections" sub=".csv upload" />
        <Box x={174} y={112} w={118} label="embed" sub="MiniLM, 384-d" />
        <Box x={334} y={112} w={132} label="RAM index" sub="TTL 30 min" tone="signal" />
        <Box x={334} y={20} w={132} label="ranked targets" sub="p50 < 120 ms" />
        <Wire d="M132,135 H172" />
        <Wire d="M292,135 H332" />
        <Wire d="M400,112 V68" />
        <g>
          <path d="M370,208 a30,8 0 1,0 60,0 a30,8 0 1,0 -60,0 v36 a30,8 0 0,0 60,0 v-36" fill="none" stroke="var(--line)" strokeOpacity={0.6} />
          <text x={442} y={236} fontSize="10.5" className="fill-chalk-dim">disk</text>
          <Wire d="M400,158 V196" dashed />
          <path d="M392,172 l16,16 M408,172 l-16,16" stroke="var(--fault)" strokeWidth={1.5} />
          <text x={262} y={186} fontSize="10.5" fill="var(--fault)">0 writes</text>
        </g>
        <Flow d="M132,135 H174 M292,135 H334 M400,112 V68" />
      </Frame>
    )
  }

  if (slug === 'agent-permit') {
    return (
      <Frame title="Agent Permit decision flow: an agent tool call hits a hook, the daemon checks presence, and either allows locally or relays to the developer's phone. Errors deny.">
        <Box x={14} y={24} w={110} label="agent" sub="tool call" />
        <Box x={170} y={24} w={110} label="hook" sub="fail closed" />
        <Box x={326} y={24} w={140} label="daemon" sub="presence check" tone="signal" />
        <Wire d="M124,47 H168" />
        <Wire d="M280,47 H324" />
        <path d="M396,104 l34,30 l-34,30 l-34,-30 z" fill="var(--cyanotype)" stroke="var(--line)" />
        <text x={377} y={138} fontSize="10.5" className="fill-chalk">desk?</text>
        <Wire d="M396,70 V102" />
        <Box x={170} y={112} w={130} label="allow locally" sub="DESK_ACTIVE" />
        <Wire d="M362,134 H302" />
        <Box x={326} y={206} w={140} label="relay to phone" sub="AWAY, LOCKED" />
        <Wire d="M396,164 V204" />
        <Box x={14} y={206} w={160} label="DENY" sub="error, EOF, timeout" tone="fault" />
        <Wire d="M225,70 V180 H94 V204" dashed />
        <Flow d="M124,47 H170 M280,47 H326 M396,70 V104 M396,164 V206" />
      </Frame>
    )
  }

  return (
    <Frame title="Task Visualizer flow: a written problem goes to Claude and comes back as a graph of decisions and next steps.">
      <Box x={14} y={112} w={118} label="problem" sub="plain text" />
      <path d="M200,108 l26,15 v30 l-26,15 l-26,-15 v-30 z" fill="var(--cyanotype)" stroke="var(--signal)" />
      <text x={186} y={142} fontSize="11" className="fill-chalk">claude</text>
      <Wire d="M132,135 H172" />
      <Wire d="M226,138 H282" />
      {/* decision graph */}
      <g stroke="var(--line)" strokeOpacity={0.7} fill="none">
        <path d="M296,138 L352,74 M296,138 L352,138 M296,138 L352,202 M352,74 L420,44 M352,74 L420,96 M352,202 L420,184 M352,202 L420,236" />
      </g>
      {[
        [296, 138, true],
        [352, 74],
        [352, 138],
        [352, 202],
        [420, 44],
        [420, 96],
        [420, 184],
        [420, 236],
      ].map(([x, y, root], i) => (
        <circle key={i} cx={x as number} cy={y as number} r={root ? 9 : 6} fill="var(--cyanotype)" stroke={root ? 'var(--signal)' : 'var(--line)'} />
      ))}
      <text x={432} y={48} fontSize="10.5" className="fill-chalk-dim">do</text>
      <text x={432} y={240} fontSize="10.5" className="fill-chalk-dim">defer</text>
      <Flow d="M132,135 H174 M226,138 H287 M296,138 L352,74 L420,44" />
    </Frame>
  )
}

/* Shared marker, rendered once per page so ids stay unique */
export function SchematicDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
      <defs>
        <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L8,4 L0,8" fill="none" stroke="var(--line)" />
        </marker>
      </defs>
    </svg>
  )
}
