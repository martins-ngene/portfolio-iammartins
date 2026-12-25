// Single source of truth for everything the site says.
// Edit here; components only lay it out.

export const site = {
  url: 'https://iammartins.com',
  name: 'Martins Ngene',
  role: 'Senior Full Stack Engineer',
  title: 'Martins Ngene: Senior Full Stack Engineer, distributed systems and applied AI',
  description:
    'Martins Ngene is a senior full stack engineer with 5+ years building distributed systems, event-driven backends and AI automation in TypeScript, Go and Python. Based in Nigeria, working remotely.',
  email: 'contact@iammartins.com',
  location: 'Nigeria, UTC+1',
  twitter: '@martins_ngene',
  blog: 'https://blog.iammartins.com',
  availability: 'Open to engineering-related positions and consulting',
  availabilityShort: 'Open to work and relocation',
  workMode: 'Nigeria (open to relocation)',
}

export const socials = [
  { label: 'GitHub', handle: 'martins-ngene', href: 'https://github.com/martins-ngene' },
  { label: 'LinkedIn', handle: 'in/martins-ngene', href: 'https://www.linkedin.com/in/martins-ngene/' },
  { label: 'X', handle: '@martins_ngene', href: 'https://x.com/martins_ngene' },
  { label: 'Dev.to', handle: '@martins_ngene', href: 'https://dev.to/martins_ngene' },
  { label: 'Writing', handle: 'blog.iammartins.com', href: 'https://blog.iammartins.com' },
]

export const proof = [
  { value: 5, suffix: '+', label: 'Years shipping production systems, since 2021' },
  { value: 25, suffix: 'h', label: 'Manual work removed every week by one pipeline' },
  { value: 120, prefix: '<', suffix: 'ms', label: 'Search over 5,000+ profiles in ConnectRank' },
  { value: 4, suffix: '', label: 'Companies across three continents' },
]

// Hero globe: where the work has run. Latency labels are illustrative.
export const regions = [
  { id: 'lagos-1', lat: 6.5, lon: 3.4, origin: true },
  { id: 'eu-central-1', lat: 50.1, lon: 8.7 },
  { id: 'eu-west-2', lat: 51.5, lon: -0.1 },
  { id: 'us-east-1', lat: 38.9, lon: -77.4 },
  { id: 'ca-central-1', lat: 43.7, lon: -79.4 },
  { id: 'ap-southeast-2', lat: -33.9, lon: 151.2 },
  { id: 'ap-south-1', lat: 19.1, lon: 72.9 },
]

export const marquee = ['TypeScript', 'Go', 'Python', 'NestJS', 'GraphQL', 'Hasura', 'PostgreSQL', 'Redis', 'Kubernetes', 'AWS', 'Cloudflare', 'OpenTelemetry', 'Claude API', 'n8n', 'Next.js']

// The invoice pipeline at Ventura, told as a pinned, scroll-driven diagram.
export const pipeline = {
  title: 'One pipeline, 25 hours a week back',
  intro:
    'Finance was matching supplier invoices to bookings by hand. I modelled the rules precisely enough that a pipeline could do it end to end, and only the real exceptions reach a person.',
  steps: [
    { k: 'Ingest', body: 'Invoices arrive by webhook from mail and supplier portals, deduplicated by an idempotency key.' },
    { k: 'Validate', body: 'An LLM extracts line items into a typed schema; early-return rules reject anything malformed, loudly.' },
    { k: 'Match', body: 'Postgres matches each invoice to bookings on currency, departure and totals, with constraints in the schema, not in hope.' },
    { k: 'Route', body: 'Matches post automatically. Exceptions go to the ops queue with the reason attached, so people decide, not dig.' },
  ],
}

export type Role = {
  hash: string
  start: string
  end: string
  role: string
  company: string
  where: string
  summary: string
  points: string[]
  stack: string[]
}

export const work: Role[] = [
  {
    hash: 'a41c9e2',
    start: 'Mar 2025',
    end: 'Jun 2026',
    role: 'Full Stack Engineer (Automations & Backend)',
    company: 'Ventura TRAVEL',
    where: 'Remote – Berlin, Germany',
    summary: 'Event-driven booking, flight and finance systems for a multi-market tour operator.',
    points: [
      'Built an invoice validation pipeline that removed 25 hours of manual work each week by modelling the business rules precisely enough to automate them end to end.',
      'Led the migration of automation workflows from Make.com to n8n, turning opaque scenario blueprints into typed, version-controlled TypeScript.',
      'Helped build an internal CRM to replace HubSpot, cutting tooling cost and fitting how the team actually works.',
      'Built reservation and flight processing on Hasura GraphQL, webhooks and async TypeScript handlers.',
    ],
    stack: ['TypeScript', 'NestJS', 'Hasura', 'GraphQL', 'PostgreSQL', 'n8n', 'Agentic AI'],
  },
  {
    hash: '7f03b1d',
    start: 'Sep 2023',
    end: 'Feb 2025',
    role: 'Senior Software Engineer (Backend & Infra)',
    company: 'FlowKeit',
    where: 'Remote',
    summary: 'Automation and AI-systems consultancy. Product engineering for clients and in-house tools.',
    points: [
      'Chose SSR, SSG or CSR per page from measured performance needs, not convention.',
      'Refactored legacy codebases into explicit TypeScript types and early-return control flow that teams could extend safely.',
      'Raised codebase quality with systematic refactoring, test coverage and documentation for teams across time zones.',
    ],
    stack: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Ruby on Rails', 'Python', 'Flask'],
  },
  {
    hash: '2c8e4a0',
    start: 'Oct 2022',
    end: 'Mar 2023',
    role: 'Senior Software Engineer (Frontend)',
    company: 'oLab',
    where: 'Remote – Sydney, Australia',
    summary: 'Product UI in a fast-moving team where priorities changed weekly.',
    points: [
      'Built React components with clean state management and API integration patterns the team could extend without fear.',
    ],
    stack: ['React', 'JavaScript', 'REST'],
  },
  {
    hash: '0d5f6b3',
    start: 'Oct 2021',
    end: 'Mar 2022',
    role: 'Software Engineer (Frontend)',
    company: 'Kleekit',
    where: 'Hybrid – Delta State, Nigeria',
    summary: 'Client web projects across industries on tight deadlines.',
    points: [
      'Shipped clean code through ambiguous briefs, design handoffs, browser constraints and multi-stakeholder feedback.',
    ],
    stack: ['React', 'Next.js', 'Node.js', 'Tailwind CSS'],
  },
]

export type Project = {
  slug: 'kryptwarden' | 'connectrank' | 'callboard' | 'sharescan' | 'wardqueue' | 'qeelnote' | 'evyplex' | 'naechste'
  name: string
  status: string
  /** Built with other people: shows a "Team project" tag on the card */
  team?: boolean
  oneLiner: string
  detail: string
  facts: string[]
  stack: string[]
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    slug: 'kryptwarden',
    name: 'KryptWarden',
    status: 'Live on Stellar Testnet',
    oneLiner: 'Spend controls for AI agents that pay their own way on Stellar.',
    detail:
      'Every agent gets a Soroban smart wallet funded with USDC, and the owner\'s rules are enforced on-chain: daily budgets, seller allowlists and expiry. Small payments settle instantly; larger ones become holds that wait for the owner\'s signature and fail closed on timeout.',
    facts: ['On-chain kill switch; owner withdrawals keep working', 'Zero-XLM agents, fees sponsored by a relayer', 'Drop-in x402 payments via kw.fetch in the TypeScript SDK'],
    stack: ['Soroban', 'Stellar', 'Circle USDC', 'x402', 'TypeScript SDK', 'PostgreSQL'],
    links: [
      { label: 'Open app', href: 'https://www.kryptwarden.xyz/dashboard' },
      { label: 'Docs', href: 'https://developers.kryptwarden.xyz' },
      { label: 'Source', href: 'https://github.com/martins-ngene/kryptwarden' },
    ],
  },
  {
    slug: 'connectrank',
    name: 'ConnectRank',
    status: 'Live, open source',
    oneLiner: 'Ranks your LinkedIn connections for outreach without ever storing them.',
    detail:
      'Upload a Connections.csv and get a prioritised outreach list. Semantic vector search is combined with deterministic decision-maker weighting, and everything lives in volatile memory with a 30-minute TTL and one-click purge.',
    facts: ['<120 ms queries over 5,000+ profiles', 'Zero disk writes, GDPR Art. 17 by design', '76% lower cloud cost on Graviton'],
    stack: ['React 19', 'FastAPI', 'Sentence-Transformers', 'AWS EC2', 'Cloudflare Tunnel'],
    links: [
      { label: 'Open app', href: 'https://connectrank.flowkeit.com' },
      { label: 'Source', href: 'https://github.com/martins-ngene/connectrank' },
    ],
  },
  {
    slug: 'callboard',
    name: 'Callboard',
    status: 'Live on Solana devnet',
    team: true,
    oneLiner: 'Turns crypto price calls into records nobody can edit.',
    detail:
      'Send a call to the Telegram bot in plain words. The agent reads it, prices it on CoinGecko and writes it to Solana as a memo. It then grades every open call on its own and replies with a hit or a miss and the data behind it.',
    facts: ['Open calls checked every 60 seconds', 'Two on-chain receipts per call: the call and its result', 'Team of three: I own backend and DevOps (API, Telegram bot, integrations, deployments)'],
    stack: ['TypeScript', 'Hono', 'grammY', 'Next.js', 'PostgreSQL', 'Solana'],
    links: [
      { label: 'Open app', href: 'https://usecallboard.vercel.app' },
      { label: 'Demo', href: 'https://youtu.be/lI3Q0CzOxEo' },
      { label: 'Source', href: 'https://github.com/martins-ngene/callboard' },
    ],
  },
  {
    slug: 'sharescan',
    name: 'ShareScan',
    status: 'Live, Android APK',
    team: true,
    oneLiner: 'Checks a Solana token before you buy it.',
    detail:
      'Share a post with a contract address from X or Telegram and get a plain-language risk verdict. Then swap through your own wallet, watch the token for liquidity pulls and big sells, or flag it on-chain for everyone else.',
    facts: ['Deterministic risk score from 0 to 100', 'Watched tokens checked every 60 seconds, with push alerts', 'Team build: I own the backend and Smart Contract (Solana program)'],
    stack: ['React Native', 'Expo', 'Hono', 'SQLite', 'Anchor', 'Jupiter'],
    links: [
      { label: 'Get the app', href: 'https://github.com/martins-ngene/sharescan/releases/tag/v1.0.0' },
      { label: 'Demo', href: 'https://youtu.be/UZTDw-nt8cU' },
      { label: 'Source', href: 'https://github.com/martins-ngene/sharescan' },
    ],
  },
  {
    slug: 'wardqueue',
    name: 'Wardqueue',
    status: 'Live on Atlassian Forge',
    team: true,
    oneLiner: 'No AI agent touches production until a human clears the queue.',
    detail:
      'An approval queue in Jira for actions requested by AI agents. Agents connect over MCP, each request gets a risk score with its reasons, and risky ones wait for a person. Approved actions run once, and every step lands in the audit log.',
    facts: ['Undecided requests expire after 4 hours', 'Works with Claude Code, Cursor and Rovo Dev', 'Team of three: I own backend and DevOps'],
    stack: ['Atlassian Forge', 'MCP', 'Rovo', 'TypeScript', 'Forge KVS'],
    links: [
      { label: 'Visit site', href: 'https://wardqueue.xyz' },
      { label: 'Source', href: 'https://github.com/martins-ngene/wardqueue' },
    ],
  },
  {
    slug: 'qeelnote',
    name: 'Qeelnote',
    status: 'Live on Atlassian Forge',
    team: true,
    oneLiner: 'Remembers every decision a team makes, and catches the ones that clash.',
    detail:
      'Qeelnote scans the Confluence pages and Jira comments you choose and suggests decisions, each with the sentence it came from. A person confirms them into one register, and new decisions are compared with the active ones.',
    facts: ['Nothing becomes a decision without a person confirming it', 'No external network access; AI runs on Forge LLMs', 'Team of three: I own backend and DevOps'],
    stack: ['Atlassian Forge', 'Forge LLMs', 'Rovo', 'Forge SQL', 'TypeScript'],
    links: [
      { label: 'Visit site', href: 'https://qeelnote.xyz' },
      { label: 'Source', href: 'https://github.com/martins-ngene/qeelnote' },
    ],
  },
  {
    slug: 'evyplex',
    name: 'Evyplex',
    status: 'Live on Atlassian Forge',
    team: true,
    oneLiner: 'Audit-ready evidence for every change in a Jira release.',
    detail:
      'Evyplex traces each work item in a release to its requirements, tests and approvals, and shows what is missing. Once the gaps are closed, it freezes a snapshot with a fingerprint that can be verified later.',
    facts: ['Templates for SOC 2, ISO 27001, PCI DSS and IEC 62304', 'SHA-256 fingerprint on every snapshot', 'Team of three: I own backend and DevOps'],
    stack: ['Atlassian Forge', 'Forge SQL', 'Rovo', 'TypeScript'],
    links: [
      { label: 'Visit site', href: 'https://evyplex.xyz' },
      { label: 'Source', href: 'https://github.com/martins-ngene/evyplex' },
    ],
  },
  {
    slug: 'naechste',
    name: 'Nächste',
    status: 'In development',
    oneLiner: 'Builds Nextcloud apps from a sentence.',
    detail:
      'Describe an app in plain English and get real, readable Nextcloud code. Preview it inside a throwaway Nextcloud, then install it into your own, download it or export it to GitHub.',
    facts: ['Each preview runs in its own short-lived Nextcloud', 'Generated apps checked with php -l, info.xsd and a frontend build', 'Connector app installs into your own instance'],
    stack: ['Next.js', 'TypeScript', 'PHP', 'Vue', 'OpenAI API', 'Fly Machines'],
    links: [
      { label: 'Source', href: 'https://github.com/martins-ngene/naechste' },
    ],
  },
]

export type Layer = {
  name: string
  role: string
  body: string
  tools: string[]
}

// Ordered top-down like a network stack: a request enters at the interface
// and is encapsulated on its way to the wire.
export const layers: Layer[] = [
  {
    name: 'Interface',
    role: 'What people touch',
    body: 'React, Next.js and Vue with rendering chosen per page from performance needs. Accessible, consistent UI with Tailwind and Radix; state in Redux or Zustand.',
    tools: ['React', 'Next.js', 'Vue', 'Tailwind CSS', 'Radix UI', 'Zustand', 'Redux'],
  },
  {
    name: 'API',
    role: 'Contracts between systems',
    body: 'REST, GraphQL and gRPC designed with failure as a first-class case. Express when simple, NestJS when a codebase needs guardrails, FastAPI or Flask when Python fits.',
    tools: ['Node.js', 'NestJS', 'Hasura GraphQL', 'gRPC', 'FastAPI', 'Flask'],
  },
  {
    name: 'Data',
    role: 'The shape everything sits on',
    body: 'Model first, implement second. PostgreSQL daily, MongoDB where the domain fits, Redis for hot paths, Prisma and Mongoose to keep access type-safe.',
    tools: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'BigQuery'],
  },
  {
    name: 'Async & automation',
    role: 'Work that should not need a human',
    body: 'Queues, webhooks and LLM-driven pipelines that take manual processes off the critical path. Claude and OpenAI wired into event-driven workflows.',
    tools: ['BullMQ', 'n8n', 'Make.com', 'Claude API', 'OpenAI API', 'Webhooks'],
  },
  {
    name: 'Infrastructure',
    role: 'Where it runs',
    body: 'AWS and GCP, containers on Docker and Kubernetes, edge on Cloudflare, and GitLab CI/CD pipelines that make shipping boring.',
    tools: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'Cloudflare', 'GitLab CI/CD'],
  },
  {
    name: 'Observability',
    role: 'Knowing before users do',
    body: 'Metrics, traces and error tracking with OpenTelemetry so telemetry stays vendor-neutral and problems surface before anyone files a ticket.',
    tools: ['OpenTelemetry', 'Prometheus', 'Grafana', 'Sentry'],
  },
  {
    name: 'Languages & OS',
    role: 'The wire',
    body: 'TypeScript across the stack, Go and Python where they fit, SQL and Bash without hesitation. Linux on servers, at home in any terminal.',
    tools: ['TypeScript', 'Go', 'Python', 'Ruby', 'SQL', 'Bash', 'Linux'],
  },
]

export type Principle = {
  file: string
  title: string
  body: string
  code: string
  lang: string
}

export const principles: Principle[] = [
  {
    file: 'reliability.ts',
    title: 'Reliability is a feature',
    body: 'Failure is not avoided, it is made visible and recoverable. Fail loudly, fail early, and never corrupt state quietly.',
    lang: 'ts',
    code: `export const validateInvoice = (inv: Invoice): Result => {
  if (!inv.id) return err('Invoice missing ID')
  if (inv.currency !== inv.booking.currency)
    return err('Currency mismatch')
  if (inv.total <= 0) return err('Invalid total')
  return ok(inv as ValidInvoice)
}`,
  },
  {
    file: 'pipeline.ts',
    title: 'Manual work is an unwritten program',
    body: 'A process that runs on human attention is a system waiting to be built. The goal is never to replace people; it is to give them their attention back.',
    lang: 'ts',
    code: `const pipeline = new Pipeline()
  .step('fetch', fetchInvoices)
  .step('validate', validateWithAI)
  .step('match', matchToBookings)
  .step('route', routeExceptions)
  .onError(notifyOpsTeam)
  .run() // replaced 25 h/week`,
  },
  {
    file: 'schema.sql',
    title: 'The data model decides the complexity',
    body: 'The shape of the data determines the complexity of everything built above it, so constraints live in the database, not in hope.',
    lang: 'sql',
    code: `CREATE TABLE reservations (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  departure_id UUID NOT NULL REFERENCES departures(id),
  currency     TEXT NOT NULL CHECK (currency ~ '^[A-Z]{3}$'),
  total        NUMERIC(12,2) NOT NULL CHECK (total > 0),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);`,
  },
  {
    file: 'hook.go',
    title: 'When in doubt, fail closed',
    body: 'Anything that guards a destructive action must deny by default. An error, an EOF or a timeout is an answer, and the answer is no.',
    lang: 'go',
    code: `func decide(ctx context.Context, req Request) Verdict {
    ctx, cancel := context.WithTimeout(ctx, 2*time.Second)
    defer cancel()
    v, err := daemon.Evaluate(ctx, req)
    if err != nil {
        return Deny // socket error, EOF, timeout
    }
    return v
}`,
  },
  {
    file: 'render.ts',
    title: 'Pick the architecture for the problem',
    body: 'A monolith when it keeps the team fast, events and services when scale demands it. Architecture is a series of trade-offs, not a trend.',
    lang: 'ts',
    code: `const strategy = (page: PageConfig) => {
  if (page.data === 'realtime') return 'SSR'
  if (page.data === 'daily') return 'ISR'
  return 'SSG' // build-time, fastest
}`,
  },
]
