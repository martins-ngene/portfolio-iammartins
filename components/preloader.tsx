import { ACCENT } from '@/lib/brand'
// Linux-style boot log shown once per session before the hero. Pure CSS timing
// so it starts before any JS; lib/motion.ts wipes it away and plays the intro.
const LINES = [
  '[    0.000000] Linux version 6.12.0-martins (gcc 14.2) #1 SMP PREEMPT_DYNAMIC',
  '[    0.000000] Command line: BOOT_IMAGE=/vmlinuz root=/dev/nvme0n1p2 ro quiet',
  '[    0.004211] x86/fpu: Supporting XSAVE feature 0x001: x87 floating point registers',
  '[    0.118430] Memory: 32617648K/33476888K available',
  '[    0.231907] smpboot: Allowing 16 CPUs, 0 hotplug CPUs',
  '[    0.402118] NET: Registered PF_INET protocol family',
  '[    0.402551] TCP established hash table entries: 262144',
  '[    0.613870] nvme nvme0: 16/0/0 default/read/poll queues',
  '[  OK  ] Mounted /home/martins.',
  '[  OK  ] Reached target Network is Online.',
  '[  OK  ] Started postgresql@16-main.service.',
  '[  OK  ] Started redis-server.service.',
  '[  OK  ] Started otel-collector.service.',
  '[  OK  ] Started invoice-pipeline.service.',
  '[  OK  ] Started martins.service - Senior Full Stack Engineer.',
  '',
  'iammartins login: guest (automatic login)',
]

export function Preloader() {
  return (
    <div className="boot" data-boot aria-hidden="true">
      {LINES.map((l, i) => (
        <div key={i} className="boot-line" style={{ ['--i' as string]: i }}>
          {l.startsWith('[  OK  ]') ? (
            <>
              [<span style={{ color: ACCENT }}>  OK  </span>]{l.slice(8)}
            </>
          ) : (
            l
          )}
        </div>
      ))}
      <div className="boot-line" style={{ ['--i' as string]: LINES.length }}>
        guest@iammartins:~$ <span className="cursor-blink">▌</span>
      </div>
      <div className="absolute right-[clamp(1rem,3vw,2rem)] bottom-[clamp(1rem,3vw,2rem)] text-right">
        <div data-boot-count className="text-[clamp(3rem,10vw,8rem)] leading-none font-extrabold text-white" style={{ fontFamily: 'var(--font-jb-mono)', letterSpacing: '-0.05em' }}>
          100
        </div>
      </div>
    </div>
  )
}
