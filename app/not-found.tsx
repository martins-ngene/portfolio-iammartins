import type { Metadata } from 'next'
import { Roll } from '@/components/btn-parts'

export const metadata: Metadata = {
  title: 'Route not found',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main id="main" className="dot-grid grid min-h-[100svh] place-items-center px-6">
      <div className="w-full max-w-xl">
        <pre className="overflow-x-auto font-mono text-[0.8125rem] leading-relaxed text-muted">
{`$ traceroute this-page
 1  edge        4 ms
 2  lb          6 ms
 3  * * *
 4  * * *      `}<span className="text-accent-ink">no route to host</span>
        </pre>
        <h1 className="display mt-8 text-[clamp(2.2rem,8vw,4.5rem)] text-fg">404, nothing at this address.</h1>
        <p className="mt-4 text-muted">The link may be old or mistyped. The rest of the network is up.</p>
        <a href="/" className="btn btn-accent mt-8">
          <Roll>Go to the homepage</Roll>
        </a>
      </div>
    </main>
  )
}
