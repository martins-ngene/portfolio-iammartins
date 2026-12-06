import { site } from '@/lib/content'

export function Footer() {
  return (
    <footer className="border-t border-hair bg-cyanotype-deep" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="wrap flex flex-col gap-4 py-8 font-mono text-[0.8125rem] text-chalk-dim sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {site.name}. Built with Next.js, set in IBM Plex.
        </p>
        <p className="flex items-center gap-3">
          <span className="pulse-dot" aria-hidden="true" />
          All systems operational
          <a href="#top" className="link-u ml-4 text-chalk">
            Back to top
          </a>
        </p>
      </div>
    </footer>
  )
}
