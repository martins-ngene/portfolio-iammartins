import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Route not found',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main id="main" className="grid-paper grid min-h-[100svh] place-items-center px-6">
      <div className="w-full max-w-xl">
        <pre className="overflow-x-auto font-mono text-[0.8125rem] leading-relaxed text-chalk-dim">
{`$ traceroute this-page
 1  edge        4 ms
 2  lb          6 ms
 3  * * *
 4  * * *      `}<span className="text-fault">no route to host</span>
        </pre>
        <h1 className="display mt-8 text-[clamp(3rem,12vw,6rem)] text-chalk">404, nothing at this address.</h1>
        <p className="mt-4 text-chalk-dim">The link may be old or mistyped. The rest of the network is up.</p>
        <a href="/" className="btn btn-filled mt-8">
          Go to the homepage
        </a>
      </div>
    </main>
  )
}
