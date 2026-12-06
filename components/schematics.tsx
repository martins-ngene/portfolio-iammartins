import { ACCENT } from '@/lib/brand'
/* Black line art on orange. Paths marked data-draw are drawn in by DrawSVG when
   the card arrives; the .flow dash keeps a packet running along the main path. */

type BoxProps = { x: number; y: number; w: number; h?: number; label: string; sub?: string; solid?: boolean }

function Box({ x, y, w, h = 48, label, sub, solid }: BoxProps) {
  return (
    <g>
      <rect data-draw x={x} y={y} width={w} height={h} rx={6} fill={solid ? '#000' : 'none'} stroke="#000" strokeWidth={1.3} />
      <text x={x + 12} y={y + (sub ? 20 : 29)} fontSize="12" fill={solid ? ACCENT : '#000'}>
        {label}
      </text>
      {sub && (
        <text x={x + 12} y={y + 37} fontSize="10.5" fill={solid ? ACCENT : '#000'} opacity={0.75}>
          {sub}
        </text>
      )}
    </g>
  )
}

const Wire = ({ d, dashed }: { d: string; dashed?: boolean }) => (
  <path data-draw d={d} fill="none" stroke="#000" strokeWidth={1.3} strokeDasharray={dashed ? '3 5' : undefined} />
)
const Flow = ({ d }: { d: string }) => (
  <path className="flow" d={d} fill="none" stroke="#000" strokeWidth={4} strokeLinecap="square" />
)

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 480 270" role="img" aria-label={title} className="h-auto w-full" style={{ fontFamily: 'var(--font-plex-mono)' }}>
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
        <Box x={334} y={112} w={132} label="RAM index" sub="TTL 30 min" solid />
        <Box x={334} y={20} w={132} label="ranked targets" sub="p50 < 120 ms" />
        <Wire d="M132,136 H174" />
        <Wire d="M292,136 H334" />
        <Wire d="M400,112 V68" />
        <path data-draw d="M370,208 a30,8 0 1,0 60,0 a30,8 0 1,0 -60,0 v36 a30,8 0 0,0 60,0 v-36" fill="none" stroke="#000" strokeWidth={1.3} />
        <Wire d="M400,160 V198" dashed />
        <path d="M391,170 l18,18 M409,170 l-18,18" stroke="#000" strokeWidth={2.2} />
        <text x={442} y={236} fontSize="10.5">disk</text>
        <text x={262} y={186} fontSize="10.5">0 writes</text>
        <Flow d="M132,136 H174 M292,136 H334 M400,112 V68" />
      </Frame>
    )
  }
  if (slug === 'agent-permit') {
    return (
      <Frame title="Agent Permit decision flow: an agent tool call hits a hook, the daemon checks presence, and either allows locally or relays to the developer's phone. Errors deny.">
        <Box x={14} y={24} w={110} label="agent" sub="tool call" />
        <Box x={170} y={24} w={110} label="hook" sub="fail closed" />
        <Box x={326} y={24} w={140} label="daemon" sub="presence check" solid />
        <Wire d="M124,48 H170" />
        <Wire d="M280,48 H326" />
        <path data-draw d="M396,104 l34,30 l-34,30 l-34,-30 z" fill="none" stroke="#000" strokeWidth={1.3} />
        <text x={377} y={138} fontSize="10.5">desk?</text>
        <Wire d="M396,72 V104" />
        <Box x={170} y={112} w={130} label="allow locally" sub="DESK_ACTIVE" />
        <Wire d="M362,134 H300" />
        <Box x={326} y={206} w={140} label="relay to phone" sub="AWAY, LOCKED" />
        <Wire d="M396,164 V206" />
        <Box x={14} y={206} w={160} label="DENY" sub="error, EOF, timeout" solid />
        <Wire d="M225,72 V180 H94 V206" dashed />
        <Flow d="M124,48 H170 M280,48 H326 M396,72 V104 M396,164 V206" />
      </Frame>
    )
  }
  return (
    <Frame title="Task Visualizer flow: a written problem goes to Claude and comes back as a graph of decisions and next steps.">
      <Box x={14} y={112} w={118} label="problem" sub="plain text" />
      <path data-draw d="M200,108 l26,15 v30 l-26,15 l-26,-15 v-30 z" fill="#000" stroke="#000" />
      <text x={185} y={142} fontSize="11" fill={ACCENT}>claude</text>
      <Wire d="M132,136 H174" />
      <Wire d="M226,138 H287" />
      <path data-draw d="M296,138 L352,74 M296,138 L352,138 M296,138 L352,202 M352,74 L420,44 M352,74 L420,96 M352,202 L420,184 M352,202 L420,236" fill="none" stroke="#000" strokeWidth={1.3} />
      {[
        [296, 138, 1],
        [352, 74, 0],
        [352, 138, 0],
        [352, 202, 0],
        [420, 44, 0],
        [420, 96, 0],
        [420, 184, 0],
        [420, 236, 0],
      ].map(([x, y, root], i) => (
        <circle key={i} cx={x} cy={y} r={root ? 9 : 6} fill={root ? '#000' : ACCENT} stroke="#000" strokeWidth={1.3} />
      ))}
      <text x={432} y={48} fontSize="10.5">do</text>
      <text x={432} y={240} fontSize="10.5">defer</text>
      <Flow d="M132,136 H174 M226,138 H287 M296,138 L352,74 L420,44" />
    </Frame>
  )
}
