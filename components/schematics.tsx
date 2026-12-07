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
    <svg viewBox="0 0 480 270" role="img" aria-label={title} className="h-auto w-full [will-change:transform]" style={{ fontFamily: 'var(--font-jb-mono)' }}>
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
  // kryptwarden
  return (
    <Frame title="KryptWarden payment flow: an AI agent pays through kw.fetch, its Soroban smart wallet checks the owner's policy, small payments settle in USDC to the seller, larger ones become holds awaiting the owner's signature, and a kill switch can pause every agent.">
      <Box x={14} y={24} w={110} label="AI agent" sub="kw.fetch()" />
      <Box x={170} y={24} w={120} label="402 challenge" sub="x402 seller" />
      <Wire d="M124,48 H170" />
      <Box x={150} y={108} w={180} h={62} label="Soroban wallet" sub="budget, allowlist, expiry" solid />
      <Wire d="M230,72 V108" />
      <path data-draw d="M240,196 l26,22 l-26,22 l-26,-22 z" fill="none" stroke="#000" strokeWidth={1.3} />
      <text x={224} y={222} fontSize="10">small?</text>
      <Wire d="M240,170 V196" />
      <Box x={14} y={194} w={150} label="settle USDC" sub="instant" />
      <Wire d="M214,218 H164" />
      <Box x={316} y={194} w={150} label="hold" sub="owner signs or fails" />
      <Wire d="M266,218 H316" />
      <Box x={356} y={108} w={110} label="kill switch" sub="pause all" />
      <Wire d="M356,139 H330" dashed />
      <Flow d="M124,48 H170 M230,72 V108 M240,170 V196 M214,218 H164" />
    </Frame>
  )
}
