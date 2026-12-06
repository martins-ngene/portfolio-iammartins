import { site } from '@/lib/content'
import { LocalClock } from './local-clock'

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-white" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="wrap pt-12">
        <div className="label flex flex-col gap-3 text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. Next.js, Archivo, JetBrains Mono.
          </p>
          <p className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            All systems operational, <LocalClock /> UTC+1
          </p>
          <a href="#top" className="underline decoration-accent underline-offset-4">
            Back to top
          </a>
        </div>
        <p data-footer-word aria-hidden="true" className="display mt-8 -mb-[0.12em] text-center text-[clamp(3rem,22vw,28rem)] whitespace-nowrap text-white">
          Martins
        </p>
      </div>
    </footer>
  )
}
