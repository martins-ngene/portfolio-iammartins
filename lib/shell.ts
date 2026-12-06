import { site, socials, work, projects, layers, principles, pipeline } from './content'

/*
  A small bash-like shell over a read-only virtual filesystem built from the
  site's content. Supports pipes (|), &&, ;, quoting, ~ and relative paths,
  history expansion (!!), and a familiar set of coreutils.
*/

export type Line = { kind: 'in' | 'out' | 'err' | 'ok' | 'dim'; text: string; href?: string; cwd?: string }

export type ShellIO = {
  print: (lines: Line[]) => void
  clear: () => void
  setTheme: (t: 'light' | 'dark' | 'toggle') => string
  open: (url: string) => void
  sleep: (ms: number) => Promise<boolean> // resolves false if interrupted
}

/* ---------------- virtual filesystem ---------------- */
type File = { type: 'file'; content: string; href?: string }
type Dir = { type: 'dir'; children: Record<string, Node> }
type Node = File | Dir

const f = (content: string, href?: string): File => ({ type: 'file', content: content.trimEnd() + '\n', href })
const d = (children: Record<string, Node>): Dir => ({ type: 'dir', children })
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

const HOME = '/home/martins'

function buildFs(): Dir {
  const workDir: Record<string, Node> = {}
  for (const w of work) {
    workDir[`${slug(w.company)}.log`] = f(
      [
        `commit ${w.hash}`,
        `Date:     ${w.start} -> ${w.end}`,
        `Role:     ${w.role}`,
        `Where:    ${w.where}`,
        '',
        `    ${w.summary}`,
        '',
        ...w.points.map((p) => `    + ${p}`),
        '',
        `    stack: ${w.stack.join(', ')}`,
      ].join('\n'),
    )
  }
  const projDir: Record<string, Node> = {}
  for (const p of projects) {
    projDir[`${p.slug}.md`] = f(
      [
        `# ${p.name}  [${p.status}]`,
        '',
        p.oneLiner,
        '',
        p.detail,
        '',
        ...p.facts.map((x) => `- ${x}`),
        '',
        `stack: ${p.stack.join(', ')}`,
        ...p.links.map((l) => `${l.label.toLowerCase()}: ${l.href}`),
      ].join('\n'),
      p.links[0]?.href,
    )
  }
  const principlesDir: Record<string, Node> = {}
  for (const pr of principles) principlesDir[pr.file] = f(`// ${pr.title}\n// ${pr.body}\n\n${pr.code}`)

  return d({
    home: d({
      martins: d({
        'README.md': f(
          [
            `# ${site.name}`,
            '',
            `${site.role}. Distributed systems, applied AI and automation.`,
            `Shipping production systems since 2020. ${site.location}.`,
            '',
            'Try: ls, cat about.txt, cd projects, git log, neofetch, ping lagos-1, help',
          ].join('\n'),
        ),
        'about.txt': f(
          'I started in the browser, followed the data into the backend, and kept going until I was the person building the systems the business runs on. Now I take processes that live on human attention and turn them into software that does not need it.',
        ),
        'contact.txt': f([`email     ${site.email}`, ...socials.map((s) => `${s.label.toLowerCase().padEnd(9)} ${s.href}`)].join('\n'), `mailto:${site.email}`),
        'stack.txt': f(layers.map((l, i) => `L${layers.length - i}  ${l.name.padEnd(20)} ${l.tools.join(', ')}`).join('\n')),
        'pipeline.md': f([`# ${pipeline.title}`, '', pipeline.intro, '', ...pipeline.steps.map((s, i) => `${i + 1}. ${s.k}: ${s.body}`)].join('\n')),
        '.bashrc': f(["export EDITOR=vim", "export PS1='\\u@\\h:\\w\\$ '", "alias ll='ls -la'", "alias hire='sudo hire martins'"].join('\n')),
        '.secrets': f('Nice try. Secrets live in a vault, not in $HOME.'),
        work: d(workDir),
        projects: d(projDir),
        principles: d(principlesDir),
      }),
    }),
    etc: d({
      hostname: f('iammartins'),
      'os-release': f('NAME="Martins OS"\nVERSION="6.0 (since 2020)"\nID=martins\nPRETTY_NAME="Martins OS 6.0 LTS"'),
      motd: f('Welcome to iammartins.com. Type help to get started.'),
    }),
    var: d({
      log: d({
        'invoice-pipeline.log': f(
          [
            '[INFO]  ingest     INV-1042 received via webhook',
            '[INFO]  validate   INV-1042 schema ok (llm extract 412ms)',
            '[INFO]  match      INV-1042 matched booking BK-88213 (EUR 4,120.00)',
            '[INFO]  route      INV-1042 posted',
            '[INFO]  ingest     INV-1043 received via webhook',
            '[WARN]  match      INV-1043 currency mismatch: invoice USD, booking EUR',
            '[INFO]  route      INV-1043 sent to ops with reason',
            '[INFO]  ingest     INV-1044 received via webhook',
            '[INFO]  validate   INV-1044 schema ok (llm extract 388ms)',
            '[INFO]  match      INV-1044 matched booking BK-88240 (EUR 960.00)',
            '[INFO]  route      INV-1044 posted',
          ].join('\n'),
        ),
      }),
    }),
    tmp: d({}),
  })
}

/* ---------------- helpers ---------------- */
// quoted tokens are marked so they skip glob expansion
const QUOTED = '\u0000'

function tokenize(input: string): string[] {
  const out: string[] = []
  let cur = ''
  let q: '"' | "'" | null = null
  let had = false
  for (let i = 0; i < input.length; i++) {
    const ch = input[i]
    if (q) {
      if (ch === q) q = null
      else cur += ch
      continue
    }
    if (ch === '"' || ch === "'") {
      q = ch
      had = true
      continue
    }
    if (/\s/.test(ch)) {
      if (cur || had) out.push(had ? QUOTED + cur : cur)
      cur = ''
      had = false
      continue
    }
    cur += ch
  }
  if (cur || had) out.push(had ? QUOTED + cur : cur)
  return out
}

// split on an operator outside quotes
function splitOutside(input: string, sep: string): string[] {
  const parts: string[] = []
  let q: string | null = null
  let start = 0
  for (let i = 0; i < input.length; i++) {
    const ch = input[i]
    if (q) {
      if (ch === q) q = null
      continue
    }
    if (ch === '"' || ch === "'") q = ch
    else if (input.startsWith(sep, i)) {
      if (sep === '|' && input[i + 1] === '|') {
        i++
        continue
      }
      parts.push(input.slice(start, i))
      start = i + sep.length
      i += sep.length - 1
    }
  }
  parts.push(input.slice(start))
  return parts
}

const fmtSize = (n: number) => String(n).padStart(5)

/* ---------------- the shell ---------------- */
export const COMMANDS = [
  'help', 'ls', 'll', 'cd', 'pwd', 'cat', 'less', 'head', 'tail', 'grep', 'wc', 'sort', 'uniq', 'tree', 'find', 'echo',
  'whoami', 'id', 'hostname', 'uname', 'date', 'uptime', 'history', 'clear', 'env', 'export', 'alias', 'which', 'type',
  'man', 'neofetch', 'ps', 'top', 'systemctl', 'journalctl', 'ping', 'curl', 'git', 'ssh', 'open', 'contact', 'theme',
  'sudo', 'rm', 'mkdir', 'touch', 'vim', 'nano', 'exit', 'logout', 'sleep', 'true', 'false', 'yes', 'cowsay', 'fortune',
]

export function createShell(io: ShellIO) {
  const root = buildFs()
  let cwd = HOME
  const history: string[] = []
  const env: Record<string, string> = {
    USER: 'guest',
    HOME,
    SHELL: '/bin/bash',
    TERM: 'xterm-256color',
    LANG: 'en_US.UTF-8',
    TZ: 'Africa/Lagos',
    EDITOR: 'vim',
    PATH: '/usr/local/bin:/usr/bin:/bin',
  }
  const aliases: Record<string, string> = { ll: 'ls -la', hire: 'sudo hire martins', la: 'ls -a' }
  const bootAt = Date.now()

  const resolve = (p: string): string => {
    if (!p || p === '~') return HOME
    if (p.startsWith('~/')) p = HOME + p.slice(1)
    const abs = p.startsWith('/') ? p : `${cwd}/${p}`
    const parts: string[] = []
    for (const seg of abs.split('/')) {
      if (!seg || seg === '.') continue
      if (seg === '..') parts.pop()
      else parts.push(seg)
    }
    return '/' + parts.join('/')
  }
  const lookup = (abs: string): Node | null => {
    let node: Node = root
    for (const seg of abs.split('/').filter(Boolean)) {
      if (node.type !== 'dir') return null
      const next: Node | undefined = node.children[seg]
      if (!next) return null
      node = next
    }
    return node
  }
  // expand * and ? against the virtual filesystem (last path segment only)
  const glob = (arg: string): string[] => {
    if (!/[*?]/.test(arg) || arg.startsWith('-')) return [arg]
    const slash = arg.lastIndexOf('/')
    const dirPart = slash >= 0 ? arg.slice(0, slash + 1) : ''
    const pat = arg.slice(slash + 1)
    const dir = lookup(resolve(dirPart || '.'))
    if (!dir || dir.type !== 'dir') return [arg]
    const re = new RegExp('^' + pat.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$')
    const hits = Object.keys(dir.children).filter((n) => re.test(n) && !n.startsWith('.')).sort()
    return hits.length ? hits.map((h) => dirPart + h) : [arg]
  }
  const pretty = (abs: string) => (abs === HOME ? '~' : abs.startsWith(HOME + '/') ? '~' + abs.slice(HOME.length) : abs)

  const uptime = () => {
    const s = Math.floor((Date.now() - bootAt) / 1000)
    const m = Math.floor(s / 60)
    return `${m}m ${s % 60}s`
  }

  // run one simple command; `input` is piped stdin
  async function run(argv: string[], input: string[] | null): Promise<{ out: Line[]; code: number }> {
    const [rawCmd, ...rest] = argv
    const cmd0 = rawCmd?.replace(QUOTED, '')
    if (!cmd0) return { out: [], code: 0 }
    if (aliases[cmd0]) return run([...tokenize(aliases[cmd0]), ...rest], input)
    const args = rest.flatMap((a) => {
      const quoted = a.startsWith(QUOTED)
      const v = (quoted ? a.slice(1) : a).replace(/\$(\w+)/g, (_, k) => env[k] ?? '')
      return quoted ? [v] : glob(v)
    })
    const flags = new Set(args.filter((a) => a.startsWith('-')).flatMap((a) => (a.startsWith('--') ? [a] : a.slice(1).split(''))))
    const pos = args.filter((a) => !a.startsWith('-'))
    const out: Line[] = []
    const o = (text: string, kind: Line['kind'] = 'out', href?: string) => out.push({ kind, text, href })
    const err = (text: string) => ({ out: [...out, { kind: 'err' as const, text }], code: 1 })
    const readText = (p: string): string[] | string => {
      const abs = resolve(p)
      const n = lookup(abs)
      if (!n) return `${cmd0}: ${p}: No such file or directory`
      if (n.type === 'dir') return `${cmd0}: ${p}: Is a directory`
      if (abs.endsWith('.secrets')) return `${cmd0}: ${p}: Permission denied`
      return n.content.replace(/\n$/, '').split('\n')
    }
    const srcLines = (): string[] | string => {
      if (pos.length) {
        const all: string[] = []
        for (const p of pos) {
          const t = readText(p)
          if (typeof t === 'string') return t
          all.push(...t)
        }
        return all
      }
      return input ?? []
    }

    switch (cmd0) {
      case 'help':
        ;[
          'Files     ls [-la]  cd  pwd  cat  less  head  tail  tree  find',
          'Text      grep [-i -n -v -c]  wc [-l]  sort [-r]  uniq  echo',
          'System    whoami  id  hostname  uname [-a]  date  uptime  ps  top',
          '          systemctl status <unit>  journalctl -u <unit>  env  history',
          'Network   ping <host>  curl <url>  ssh <host>',
          'Me        neofetch  git log  contact  open <thing>  theme [light|dark]',
          'Shell     |  &&  ;  !!  Tab completes  Up/Down history  Ctrl+L clears  Ctrl+C stops',
          '',
          'Start with: cat README.md, ls projects, git log --oneline, ping eu-central-1',
        ].forEach((l) => o(l))
        return { out, code: 0 }

      case 'ls': {
        const targets = pos.length ? pos : ['.']
        for (const t of targets) {
          const abs = resolve(t)
          const n = lookup(abs)
          if (!n) return err(`ls: cannot access '${t}': No such file or directory`)
          if (targets.length > 1 && n.type === 'dir') o(`${t}:`, 'dim')
          if (n.type === 'file') {
            o(t)
            continue
          }
          let names = Object.keys(n.children).sort()
          if (!flags.has('a')) names = names.filter((x) => !x.startsWith('.'))
          else names = ['.', '..', ...names]
          if (flags.has('l')) {
            o(`total ${names.length}`, 'dim')
            for (const name of names) {
              const c = name === '.' || name === '..' ? n : n.children[name]
              const isDir = c.type === 'dir'
              const size = c.type === 'file' ? c.content.length : 4096
              out.push({
                kind: isDir ? 'ok' : 'out',
                text: `${isDir ? 'drwxr-xr-x' : '-rw-r--r--'} 1 martins martins ${fmtSize(size)} Dec  6 2026 ${name}${isDir ? '/' : ''}`,
              })
            }
          } else {
            const parts = names.map((name) => {
              const c = name === '.' || name === '..' ? n : n.children[name]
              return c.type === 'dir' ? `${name}/` : name
            })
            if (parts.length) o(parts.join('   '))
          }
        }
        return { out, code: 0 }
      }

      case 'cd': {
        const target = pos[0] === '-' ? env.OLDPWD || HOME : pos[0] ?? HOME
        const abs = resolve(target)
        const n = lookup(abs)
        if (!n) return err(`cd: ${target}: No such file or directory`)
        if (n.type !== 'dir') return err(`cd: ${target}: Not a directory`)
        env.OLDPWD = cwd
        cwd = abs
        env.PWD = cwd
        return { out, code: 0 }
      }
      case 'pwd':
        o(cwd)
        return { out, code: 0 }

      case 'cat':
      case 'less':
      case 'more': {
        if (!pos.length && input) {
          input.forEach((l) => o(l))
          return { out, code: 0 }
        }
        if (!pos.length) return err(`${cmd0}: missing file operand`)
        for (const p of pos) {
          const t = readText(p)
          if (typeof t === 'string') return err(t)
          const n = lookup(resolve(p)) as File
          t.forEach((l) => o(l))
          if (n.href) o(`→ ${n.href}`, 'ok', n.href)
        }
        return { out, code: 0 }
      }

      case 'head':
      case 'tail': {
        const nIdx = args.indexOf('-n')
        const count = nIdx >= 0 ? parseInt(args[nIdx + 1] || '10', 10) : parseInt([...flags].find((x) => /^\d+$/.test(x)) || '10', 10)
        const filePos = pos.filter((p) => !/^\d+$/.test(p))
        const src = filePos.length ? (readText(filePos[0]) as string[] | string) : input ?? []
        if (typeof src === 'string') return err(src)
        ;(cmd0 === 'head' ? src.slice(0, count) : src.slice(-count)).forEach((l) => o(l))
        return { out, code: 0 }
      }

      case 'grep': {
        const pattern = pos[0]
        if (!pattern) return err('usage: grep [-i -n -v -c] PATTERN [FILE...]')
        const files = pos.slice(1)
        let re: RegExp
        try {
          re = new RegExp(pattern, flags.has('i') ? 'i' : '')
        } catch {
          // basic grep treats unbalanced metacharacters literally
          re = new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), flags.has('i') ? 'i' : '')
        }
        const src = files.length ? files.flatMap((p) => { const t = readText(p); return typeof t === 'string' ? [] : t }) : input ?? []
        const hits = src.map((l, i) => ({ l, i })).filter(({ l }) => re.test(l) !== flags.has('v'))
        if (flags.has('c')) o(String(hits.length))
        else hits.forEach(({ l, i }) => o(flags.has('n') ? `${i + 1}:${l}` : l))
        return { out, code: hits.length ? 0 : 1 }
      }

      case 'wc': {
        const src = srcLines()
        if (typeof src === 'string') return err(src)
        const words = src.join(' ').split(/\s+/).filter(Boolean).length
        const chars = src.join('\n').length
        if (flags.has('l')) o(String(src.length))
        else if (flags.has('w')) o(String(words))
        else if (flags.has('c')) o(String(chars))
        else o(`${String(src.length).padStart(7)} ${String(words).padStart(7)} ${String(chars).padStart(7)}`)
        return { out, code: 0 }
      }
      case 'sort': {
        const src = srcLines()
        if (typeof src === 'string') return err(src)
        const s = [...src].sort((a, b) => a.localeCompare(b))
        ;(flags.has('r') ? s.reverse() : s).forEach((l) => o(l))
        return { out, code: 0 }
      }
      case 'uniq': {
        const src = srcLines()
        if (typeof src === 'string') return err(src)
        src.filter((l, i) => l !== src[i - 1]).forEach((l) => o(l))
        return { out, code: 0 }
      }

      case 'tree': {
        const abs = resolve(pos[0] ?? '.')
        const n = lookup(abs)
        if (!n || n.type !== 'dir') return err(`tree: ${pos[0] ?? '.'}: not a directory`)
        let dirs = 0
        let files = 0
        o(pretty(abs), 'ok')
        const walk = (node: Dir, prefix: string) => {
          const names = Object.keys(node.children).filter((x) => !x.startsWith('.')).sort()
          names.forEach((name, i) => {
            const last = i === names.length - 1
            const c = node.children[name]
            out.push({ kind: c.type === 'dir' ? 'ok' : 'out', text: `${prefix}${last ? '└── ' : '├── '}${name}` })
            if (c.type === 'dir') {
              dirs++
              walk(c, prefix + (last ? '    ' : '│   '))
            } else files++
          })
        }
        walk(n, '')
        o('')
        o(`${dirs} directories, ${files} files`, 'dim')
        return { out, code: 0 }
      }

      case 'find': {
        const start = resolve(pos[0] ?? '.')
        const nameIdx = args.indexOf('-name')
        const pat = nameIdx >= 0 ? args[nameIdx + 1] : null
        const re = pat ? new RegExp('^' + pat.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$') : null
        const n = lookup(start)
        if (!n) return err(`find: '${pos[0]}': No such file or directory`)
        const walk = (node: Node, path: string, name: string) => {
          if (!re || re.test(name)) o(pretty(path))
          if (node.type === 'dir') for (const [k, c] of Object.entries(node.children)) walk(c, `${path}/${k}`, k)
        }
        walk(n, start === '/' ? '' : start, start.split('/').pop() || '/')
        return { out, code: 0 }
      }

      case 'echo':
        o(args.join(' '))
        return { out, code: 0 }
      case 'whoami':
        o('guest')
        o(`(you are visiting ${site.name}, ${site.role.toLowerCase()})`, 'dim')
        return { out, code: 0 }
      case 'id':
        o('uid=1000(guest) gid=1000(guest) groups=1000(guest),27(recruiters),100(curious)')
        return { out, code: 0 }
      case 'hostname':
        o('iammartins')
        return { out, code: 0 }
      case 'uname':
        o(flags.has('a') ? 'Linux iammartins 6.12.0-martins #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux' : 'Linux')
        return { out, code: 0 }
      case 'date':
        o(new Date().toLocaleString('en-GB', { timeZone: 'Africa/Lagos', dateStyle: 'full', timeStyle: 'long' }))
        return { out, code: 0 }
      case 'uptime':
        o(`up ${uptime()} this session, 6 years in production, load average: 0.42, 0.37, 0.31`)
        return { out, code: 0 }
      case 'history':
        history.forEach((h, i) => o(`${String(i + 1).padStart(5)}  ${h}`))
        return { out, code: 0 }
      case 'clear':
        io.clear()
        return { out: [], code: 0 }
      case 'env':
      case 'printenv':
        Object.entries(env).forEach(([k, v]) => o(`${k}=${v}`))
        return { out, code: 0 }
      case 'export':
        for (const a of pos) {
          const [k, ...v] = a.split('=')
          if (k) env[k] = v.join('=')
        }
        return { out, code: 0 }
      case 'alias':
        if (!pos.length) Object.entries(aliases).forEach(([k, v]) => o(`alias ${k}='${v}'`))
        else
          for (const a of pos) {
            const [k, ...v] = a.split('=')
            if (k && v.length) aliases[k] = v.join('=')
          }
        return { out, code: 0 }
      case 'which':
      case 'type':
        for (const p of pos) {
          if (aliases[p]) o(`${p} is aliased to '${aliases[p]}'`)
          else if (COMMANDS.includes(p)) o(cmd0 === 'which' ? `/usr/bin/${p}` : `${p} is /usr/bin/${p}`)
          else return err(`${cmd0}: ${p}: not found`)
        }
        return { out, code: 0 }

      case 'man': {
        const page = pos[0]
        if (!page) return err('What manual page do you want? Try: man martins')
        if (page === 'martins' || page === 'principles') {
          o('MARTINS(1)                 User Commands                MARTINS(1)', 'dim')
          o('')
          o('NAME', 'ok')
          o(`       martins - ${site.role.toLowerCase()}`)
          o('')
          o('DESCRIPTION', 'ok')
          principles.forEach((p) => o(`       ${p.title}. ${p.body}`))
          o('')
          o('SEE ALSO', 'ok')
          o('       contact(1), git-log(1), neofetch(1)')
          return { out, code: 0 }
        }
        if (COMMANDS.includes(page)) {
          o(`${page}: run 'help' for the short version. This shell keeps man pages for martins(1) only.`)
          return { out, code: 0 }
        }
        return err(`No manual entry for ${page}`)
      }

      case 'neofetch':
      case 'fastfetch': {
        const art = [
          '  __  __      ',
          ' |  \\/  |     ',
          ' | \\  / |     ',
          ' | |\\/| |     ',
          ' | |  | |     ',
          ' |_|  |_|_    ',
          '              ',
          '              ',
          '              ',
          '              ',
        ]
        const info: [string, string][] = [
          ['', 'guest@iammartins'],
          ['', '----------------'],
          ['OS', 'Martins OS 6.0 LTS (since 2020)'],
          ['Host', site.name],
          ['Role', site.role],
          ['Kernel', 'TypeScript, Go, Python'],
          ['Uptime', `6+ years, ${uptime()} this session`],
          ['Shell', 'bash (with opinions)'],
          ['Packages', 'NestJS, Hasura, PostgreSQL, Redis, K8s, AWS'],
          ['Location', `${site.location}, ${site.workMode.toLowerCase()}`],
        ]
        art.forEach((a, i) => {
          const [k, v] = info[i] ?? ['', '']
          out.push({ kind: 'ok', text: a + (k ? `${k}: ` : '') + v })
        })
        return { out, code: 0 }
      }

      case 'ps':
        ;[
          'USER       PID %CPU %MEM COMMAND',
          'martins      1  0.0  0.1 /sbin/init --career',
          'martins    214  2.4  1.2 invoice-pipeline --workers=4',
          'martins    311  0.8  0.9 postgres: 16/main',
          'martins    342  0.3  0.4 redis-server *:6379',
          'martins    407  0.6  0.7 otel-collector --config=/etc/otel.yaml',
          'martins    512  1.1  0.6 connectrank-api --ttl=30m',
          'martins    613  0.4  0.5 kryptwarden-relayer --network=testnet',
          'guest      999  0.1  0.1 bash',
        ].forEach((l, i) => o(l, i === 0 ? 'dim' : 'out'))
        return { out, code: 0 }
      case 'top':
      case 'htop':
        o('top - snapshot (press nothing, it does not refresh)', 'dim')
        return run(['ps'], null).then((r) => ({ out: [...out, ...r.out], code: 0 }))

      case 'systemctl': {
        const unit = (pos[1] || pos[0] || '').replace(/\.service$/, '')
        if (pos[0] !== 'status' || !unit) return err('usage: systemctl status <unit>   (try invoice-pipeline, martins)')
        if (unit === 'martins') {
          o('● martins.service - Senior Full Stack Engineer', 'ok')
          o('     Loaded: loaded (/etc/systemd/system/martins.service; enabled)')
          o('     Active: active (running) since 2020; 6+ years ago')
          o(`     Status: "${site.availability}"`)
          o(`       Mode: ${site.workMode}`)
          return { out, code: 0 }
        }
        if (unit === 'invoice-pipeline') {
          o('● invoice-pipeline.service - Supplier invoice matching', 'ok')
          o('     Loaded: loaded (/etc/systemd/system/invoice-pipeline.service; enabled)')
          o('     Active: active (running)')
          o('   Saved:    25 h/week of manual work')
          o('   See:      journalctl -u invoice-pipeline', 'dim')
          return { out, code: 0 }
        }
        return err(`Unit ${unit}.service could not be found.`)
      }
      case 'journalctl': {
        const t = readText('/var/log/invoice-pipeline.log') as string[]
        t.forEach((l) => out.push({ kind: l.startsWith('[WARN]') ? 'err' : 'out', text: l }))
        return { out, code: 0 }
      }

      case 'ping': {
        const host = pos.find((x) => !/^\d+$/.test(x))
        if (!host) return err('ping: usage error: Destination address required')
        const base: Record<string, number> = {
          'lagos-1': 3, localhost: 0.04, '127.0.0.1': 0.04, 'eu-central-1': 41, 'eu-west-2': 52, 'us-east-1': 118,
          'ca-central-1': 126, 'ap-south-1': 148, 'ap-southeast-2': 212, 'iammartins.com': 9,
        }
        const ms = base[host] ?? 30 + (host.length * 7) % 120
        const ip = host === 'localhost' ? '127.0.0.1' : `10.${host.length * 3}.${(host.charCodeAt(0) * 7) % 255}.${(host.length * 31) % 255}`
        io.print([{ kind: 'out', text: `PING ${host} (${ip}) 56(84) bytes of data.` }])
        const count = Math.min(parseInt(args[args.indexOf('-c') + 1] || '4', 10) || 4, 10)
        const times: number[] = []
        for (let i = 0; i < count; i++) {
          const ok = await io.sleep(i === 0 ? 300 : 700)
          if (!ok) {
            io.print([{ kind: 'dim', text: '^C' }])
            break
          }
          const t = Math.max(0.03, ms + (Math.random() - 0.5) * ms * 0.15)
          times.push(t)
          io.print([{ kind: 'out', text: `64 bytes from ${host} (${ip}): icmp_seq=${i + 1} ttl=57 time=${t.toFixed(1)} ms` }])
        }
        const avg = times.reduce((a, b) => a + b, 0) / (times.length || 1)
        o('')
        o(`--- ${host} ping statistics ---`, 'dim')
        o(`${times.length} packets transmitted, ${times.length} received, 0% packet loss`)
        if (times.length) o(`rtt min/avg/max = ${Math.min(...times).toFixed(1)}/${avg.toFixed(1)}/${Math.max(...times).toFixed(1)} ms`)
        return { out, code: 0 }
      }

      case 'curl':
      case 'wget': {
        const url = pos[0]
        if (!url) return err(`${cmd0}: no URL specified`)
        if (/iammartins\.com\/?(api\/)?(me|whoami)?$/.test(url) || url.includes('/api/me')) {
          const json = {
            name: site.name,
            role: site.role,
            location: site.location,
            work: site.workMode,
            since: 2020,
            available: true,
            email: site.email,
            stack: ['TypeScript', 'Go', 'Python', 'PostgreSQL', 'AWS'],
          }
          if (flags.has('I') || flags.has('i')) {
            o('HTTP/2 200', 'ok')
            o('content-type: application/json')
            o('x-powered-by: coffee')
            if (flags.has('I')) return { out, code: 0 }
          }
          JSON.stringify(json, null, 2).split('\n').forEach((l) => o(l))
          return { out, code: 0 }
        }
        return err(`${cmd0}: (6) Could not resolve host: ${url}. Try: curl iammartins.com/api/me`)
      }

      case 'git': {
        const sub = pos[0]
        if (sub === 'log') {
          const oneline = flags.has('--oneline')
          work.forEach((w, i) => {
            if (oneline) {
              out.push({ kind: 'out', text: `${w.hash} ${w.role} @ ${w.company} (${w.where})` })
            } else {
              o(`commit ${w.hash}`, 'ok')
              o(`Author: ${site.name} <${site.email}>`)
              o(`Date:   ${w.start} -> ${w.end}`)
              o('')
              o(`    ${w.role} @ ${w.company}, ${w.where}`)
              o('')
            }
          })
          return { out, code: 0 }
        }
        if (sub === 'status') {
          o('On branch main')
          o('Changes to be committed:', 'ok')
          o('        new file:   your-team.md   (open to engineering-related positions and consulting)')
          return { out, code: 0 }
        }
        if (sub === 'blame') {
          o('^a41c9e2 (Martins Ngene 2020) everything in this terminal')
          return { out, code: 0 }
        }
        if (sub === 'push') return err('remote: Permission denied to guest. Fork it instead.')
        return err(`git: '${sub ?? ''}' is not a git command here. Try: git log, git status`)
      }

      case 'ssh': {
        const host = pos[0] ?? ''
        if (/martins|iammartins/.test(host)) {
          o('Connection to iammartins.com established.', 'ok')
          o('The fastest way in is email:')
          o(site.email, 'ok', `mailto:${site.email}`)
          return { out, code: 0 }
        }
        return err(`ssh: connect to host ${host || '(none)'} port 22: Connection refused`)
      }

      case 'open':
      case 'xdg-open': {
        const what = (pos[0] ?? '').toLowerCase()
        const map: Record<string, string> = Object.fromEntries([
          ...socials.map((s) => [s.label.toLowerCase(), s.href]),
          ['email', `mailto:${site.email}`],
          ['mail', `mailto:${site.email}`],
          ['blog', site.blog],
          ['connectrank', 'https://connectrank.flowkeit.com'],
          ['kryptwarden', 'https://www.kryptwarden.xyz'],
          ['flowkeit', 'https://flowkeit.com'],
        ])
        const href = map[what]
        if (!href) return err(`open: ${what || '(nothing)'}: unknown. Try: ${Object.keys(map).join(', ')}`)
        io.open(href)
        o(`Opening ${href}`, 'ok', href)
        return { out, code: 0 }
      }
      case 'contact':
      case 'mail':
        o(site.email, 'ok', `mailto:${site.email}`)
        socials.forEach((s) => out.push({ kind: 'out', text: `${s.label.padEnd(10)}${s.handle}`, href: s.href }))
        return { out, code: 0 }

      case 'theme': {
        const t = (pos[0] as 'light' | 'dark' | undefined) ?? 'toggle'
        if (!['light', 'dark', 'toggle'].includes(t)) return err('usage: theme [light|dark]')
        o(`theme set to ${io.setTheme(t)}`, 'ok')
        return { out, code: 0 }
      }

      case 'sudo': {
        if (pos.join(' ') === 'hire martins' || pos[0] === 'hire') {
          o('[sudo] password for guest: ********', 'dim')
          o('Permission granted. Opening a channel.', 'ok')
          o(site.email, 'ok', `mailto:${site.email}?subject=Let%27s%20talk`)
          return { out, code: 0 }
        }
        if (pos[0] === 'rm') return run(pos, input)
        return err('guest is not in the sudoers file. This incident will be reported (to Martins, who will find it funny).')
      }
      case 'rm':
        if (flags.has('r') || flags.has('f')) return err('rm: refusing to run. This system fails closed.')
        return err(`rm: cannot remove '${pos[0] ?? ''}': Read-only file system`)
      case 'mkdir':
      case 'touch':
        return err(`${cmd0}: cannot create '${pos[0] ?? ''}': Read-only file system`)
      case 'vim':
      case 'vi':
      case 'nano':
      case 'emacs':
        return err(`${cmd0}: read-only portfolio. (And yes, you would have needed :q! to get out.)`)
      case 'exit':
      case 'logout':
        o('logout', 'dim')
        o('Connection to iammartins.com closed. Reconnecting...', 'dim')
        cwd = HOME
        return { out, code: 0 }
      case 'sleep': {
        const s = Math.min(parseFloat(pos[0] || '1'), 10)
        await io.sleep(s * 1000)
        return { out, code: 0 }
      }
      case 'true':
        return { out, code: 0 }
      case 'false':
        return { out, code: 1 }
      case 'yes':
        for (let i = 0; i < 12; i++) o(pos[0] ?? 'y')
        o('(stopped after 12, unlike the real one)', 'dim')
        return { out, code: 0 }
      case 'fortune': {
        const p = principles[Math.floor(Math.random() * principles.length)]
        o(`"${p.body}"`)
        o(`    -- ${p.title}`, 'dim')
        return { out, code: 0 }
      }
      case 'cowsay': {
        const msg = pos.join(' ') || 'Hire Martins'
        o(' ' + '_'.repeat(msg.length + 2))
        o(`< ${msg} >`)
        o(' ' + '-'.repeat(msg.length + 2))
        ;['        \\   ^__^', '         \\  (oo)\\_______', '            (__)\\       )\\/\\', '                ||----w |', '                ||     ||'].forEach((l) => o(l))
        return { out, code: 0 }
      }
      default:
        return err(`${cmd0}: command not found. Type help to see what works.`)
    }
  }

  async function exec(raw: string) {
    let line = raw.trim()
    if (line.includes('!!')) line = line.replace(/!!/g, history[history.length - 1] ?? '')
    io.print([{ kind: 'in', text: line, cwd: pretty(cwd) }])
    if (!line) return
    history.push(line)

    // ; and && chains
    for (const seq of splitOutside(line, ';')) {
      let ok = true
      for (const chain of splitOutside(seq, '&&')) {
        if (!ok) break
        const stages = splitOutside(chain, '|').map((s) => tokenize(s.trim()))
        let piped: string[] | null = null
        let result: { out: Line[]; code: number } = { out: [], code: 0 }
        for (let i = 0; i < stages.length; i++) {
          result = await run(stages[i], piped)
          if (i < stages.length - 1) piped = result.out.filter((l) => l.kind !== 'err').map((l) => l.text)
          else io.print(result.out)
          if (result.code !== 0 && i < stages.length - 1) {
            io.print(result.out.filter((l) => l.kind === 'err'))
          }
        }
        ok = result.code === 0
      }
    }
  }

  function complete(partial: string): { value: string; options: string[] } {
    const tokens = partial.split(/\s+/)
    const last = tokens[tokens.length - 1]
    if (tokens.length === 1) {
      const opts = [...COMMANDS, ...Object.keys(aliases)].filter((c) => c.startsWith(last)).sort()
      if (opts.length === 1) return { value: opts[0] + ' ', options: [] }
      return { value: partial, options: opts }
    }
    const slash = last.lastIndexOf('/')
    const dirPart = slash >= 0 ? last.slice(0, slash + 1) : ''
    const base = slash >= 0 ? last.slice(slash + 1) : last
    const dir = lookup(resolve(dirPart || '.'))
    if (!dir || dir.type !== 'dir') return { value: partial, options: [] }
    const names = Object.keys(dir.children).filter((n) => n.startsWith(base) && (base.startsWith('.') || !n.startsWith('.')))
    if (names.length === 1) {
      const n = names[0]
      const isDir = dir.children[n].type === 'dir'
      tokens[tokens.length - 1] = dirPart + n + (isDir ? '/' : ' ')
      return { value: tokens.join(' '), options: [] }
    }
    // longest common prefix
    if (names.length > 1) {
      let lcp = names[0]
      for (const n of names) while (!n.startsWith(lcp)) lcp = lcp.slice(0, -1)
      tokens[tokens.length - 1] = dirPart + lcp
      return { value: tokens.join(' '), options: names.map((n) => (dir.children[n].type === 'dir' ? n + '/' : n)) }
    }
    return { value: partial, options: [] }
  }

  return { exec, complete, history, prompt: () => `guest@iammartins:${pretty(cwd)}$` }
}
