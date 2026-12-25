import { useId } from 'react'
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

function Wire({ d, dashed }: { d: string; dashed?: boolean }) {
  const id = useId()
  if (!dashed) return <path data-draw d={d} fill="none" stroke="#000" strokeWidth={1.3} />
  // DrawSVG animates stroke-dasharray, which would erase the dashes, so it draws
  // a solid mask instead and the dashed line is revealed along with it.
  return (
    <>
      <mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={480} height={270}>
        <path data-draw d={d} fill="none" stroke="#fff" strokeWidth={6} />
      </mask>
      <path d={d} fill="none" stroke="#000" strokeWidth={1.3} strokeDasharray="3 5" mask={`url(#${id})`} />
    </>
  )
}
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
  if (slug === 'callboard') {
    return (
      <Frame title="Callboard flow: a price call sent on Telegram is parsed by the agent, priced on CoinGecko and written to Solana as a memo. A grader checks it every 60 seconds and writes the result as a second memo.">
        <Box x={14} y={24} w={130} label="Telegram" sub="BONK +40% in 48h" />
        <Box x={180} y={24} w={124} label="agent" sub="LLM reads call" />
        <Box x={346} y={24} w={120} label="CoinGecko" sub="live price" />
        <Box x={158} y={112} w={168} label="Solana memo" sub="the call, timestamped" solid />
        <Box x={14} y={200} w={134} label="grader" sub="checks every 60 s" />
        <Box x={336} y={200} w={130} label="result memo" sub="hit or miss" />
        <Wire d="M144,48 H180" />
        <Wire d="M304,48 H346" />
        <Wire d="M242,72 V112" />
        <Wire d="M158,136 H81 V200" />
        <Wire d="M148,224 H336" />
        <Flow d="M144,48 H180 M242,72 V112 M158,136 H81 V200 M148,224 H336" />
      </Frame>
    )
  }
  if (slug === 'sharescan') {
    return (
      <Frame title="ShareScan flow: a shared post is scanned for a token address, checked against CoinGecko and on-chain data, and given a risk verdict from 0 to 100. The user can then swap, watch the token or flag it on-chain.">
        <Box x={14} y={24} w={130} label="shared post" sub="X, Telegram, QR" />
        <Box x={174} y={24} w={134} label="scan" sub="finds the address" />
        <Box x={346} y={24} w={120} label="CoinGecko" sub="token, pools" />
        <Box x={166} y={112} w={150} label="verdict" sub="risk 0 to 100" solid />
        <Box x={14} y={200} w={130} label="swap" sub="your own wallet" />
        <Box x={176} y={200} w={130} label="watch" sub="push alerts" />
        <Box x={336} y={200} w={130} label="flag" sub="Solana program" />
        <Wire d="M144,48 H174" />
        <Wire d="M308,48 H346" />
        <Wire d="M241,72 V112" />
        <Wire d="M166,136 H79 V200" />
        <Wire d="M241,160 V200" />
        <Wire d="M316,136 H401 V200" />
        <Flow d="M144,48 H174 M241,72 V112 M166,136 H79 V200 M241,160 V200 M316,136 H401 V200" />
      </Frame>
    )
  }
  if (slug === 'wardqueue') {
    return (
      <Frame title="Wardqueue flow: an AI agent sends a request over MCP, it gets a risk score and passes through policies, a person approves it in the queue, the action runs once in Jira, and every step is written to the audit log.">
        <Box x={14} y={24} w={120} label="AI agent" sub="MCP request" />
        <Box x={176} y={24} w={120} label="risk score" sub="0 to 100" />
        <Box x={340} y={24} w={126} label="policy" sub="freeze windows" />
        <Box x={316} y={112} w={150} label="approval queue" sub="a person decides" solid />
        <Box x={14} y={112} w={150} label="run action" sub="once, in Jira" />
        <Box x={14} y={200} w={150} label="audit log" sub="every step" />
        <Wire d="M134,48 H176" />
        <Wire d="M296,48 H340" />
        <Wire d="M403,72 V112" />
        <Wire d="M316,136 H164" />
        <Wire d="M89,160 V200" />
        <Wire d="M391,160 V224 H164" dashed />
        <text x={204} y={128} fontSize="10.5">approved</text>
        <text x={212} y={216} fontSize="10.5">denied</text>
        <Flow d="M134,48 H176 M296,48 H340 M403,72 V112 M316,136 H164 M89,160 V200" />
      </Frame>
    )
  }
  if (slug === 'qeelnote') {
    return (
      <Frame title="Qeelnote flow: Confluence pages and Jira comments are scanned, AI suggests decisions with their source, a person confirms them into the register, and each one is checked for conflicts.">
        <Box x={14} y={24} w={120} label="Confluence" sub="pages" />
        <Box x={14} y={112} w={120} label="Jira" sub="comments" />
        <Box x={180} y={68} w={130} label="AI suggests" sub="with the source" />
        <Box x={346} y={68} w={120} label="person" sub="confirms" />
        <Box x={326} y={190} w={140} label="register" sub="owners, reasons" solid />
        <Box x={110} y={190} w={140} label="conflict check" sub="side by side" />
        <Wire d="M134,48 H157 V92 H180" />
        <Wire d="M134,136 H157 V92" />
        <Wire d="M310,92 H346" />
        <Wire d="M406,116 V190" />
        <Wire d="M326,214 H250" />
        <Flow d="M134,48 H157 V92 H180 M310,92 H346 M406,116 V190 M326,214 H250" />
      </Frame>
    )
  }
  if (slug === 'evyplex') {
    return (
      <Frame title="Evyplex flow: Jira work items and Confluence pages are joined into trace chains and checked against evidence rules. Gaps are fixed and rebuilt, and the result is frozen as a snapshot with a SHA-256 fingerprint.">
        <Box x={14} y={24} w={120} label="Jira" sub="work items" />
        <Box x={14} y={112} w={120} label="Confluence" sub="requirements" />
        <Box x={180} y={68} w={120} label="trace chains" sub="per work item" />
        <Box x={336} y={68} w={130} label="evidence rules" sub="4 templates" />
        <Box x={316} y={190} w={150} label="snapshot" sub="SHA-256, frozen" solid />
        <Box x={150} y={190} w={130} label="gaps" sub="fix and rebuild" />
        <Wire d="M134,48 H157 V92 H180" />
        <Wire d="M134,136 H157 V92" />
        <Wire d="M300,92 H336" />
        <Wire d="M420,116 V190" />
        <Wire d="M360,116 V153 H250 V190" />
        <Wire d="M210,190 V116" dashed />
        <Flow d="M134,48 H157 V92 H180 M300,92 H336 M420,116 V190" />
      </Frame>
    )
  }
  if (slug === 'naechste') {
    return (
      <Frame title="Nächste flow: a sentence becomes an app spec and Nextcloud code, the app is previewed in a throwaway Nextcloud, then a connector installs it into your own Nextcloud. The code can also be exported.">
        <Box x={14} y={24} w={122} label="a sentence" sub="plain English" />
        <Box x={170} y={24} w={124} label="generator" sub="spec, PHP, Vue" />
        <Box x={330} y={24} w={136} label="sandbox" sub="throwaway cloud" />
        <Box x={326} y={112} w={140} label="connector" sub="one-click install" solid />
        <Box x={316} y={200} w={150} label="your Nextcloud" sub="app installed" />
        <Box x={162} y={112} w={130} label="export" sub="zip, tar, GitHub" />
        <Wire d="M136,48 H170" />
        <Wire d="M294,48 H330" />
        <Wire d="M398,72 V112" />
        <Wire d="M396,160 V200" />
        <Wire d="M227,72 V112" dashed />
        <Flow d="M136,48 H170 M294,48 H330 M398,72 V112 M396,160 V200" />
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
