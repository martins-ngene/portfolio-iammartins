import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import { site, socials } from '@/lib/content'
import { ACCENT, ACCENT_INK_LIGHT, ACCENT_INK_DARK } from '@/lib/brand'
import './globals.css'

// Self-hosted Archivo variable (wght 100-900, wdth 62-125): one file covers
// the extra-condensed black display type and the regular body text.
const archivo = localFont({
  src: './fonts/archivo-var.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  variable: '--font-archivo',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
  fallback: ['Arial Narrow', 'ui-sans-serif', 'system-ui', 'sans-serif'],
})

const plexMono = localFont({
  src: [
    { path: './fonts/plex-mono-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/plex-mono-500.woff2', weight: '500', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-plex-mono',
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    'Martins Ngene',
    'Senior Full Stack Engineer',
    'Senior Software Engineer',
    'Distributed Systems Engineer',
    'Applied AI Engineer',
    'Automation Engineer',
    'TypeScript',
    'Go',
    'Node.js',
    'NestJS',
    'GraphQL',
    'Hasura',
    'PostgreSQL',
    'Next.js',
    'React',
    'AWS',
    'Remote Software Engineer Nigeria',
  ],
  alternates: { canonical: '/' },
  category: 'technology',
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: '/',
    siteName: site.name,
    title: site.title,
    description: site.description,
    firstName: 'Martins',
    lastName: 'Ngene',
    username: 'martins-ngene',
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    creator: site.twitter,
    site: site.twitter,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
  colorScheme: 'light dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

const bootScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion')}if(sessionStorage.getItem('booted')){d.classList.add('booted')}}catch(e){}})()`

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: 'en',
      publisher: { '@id': `${site.url}/#person` },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${site.url}/#profile`,
      url: site.url,
      name: site.title,
      isPartOf: { '@id': `${site.url}/#website` },
      mainEntity: { '@id': `${site.url}/#person` },
      dateModified: '2026-12-06',
    },
    {
      '@type': 'Person',
      '@id': `${site.url}/#person`,
      name: site.name,
      givenName: 'Martins',
      familyName: 'Ngene',
      url: site.url,
      email: `mailto:${site.email}`,
      image: `${site.url}/opengraph-image`,
      jobTitle: site.role,
      description: site.description,
      homeLocation: { '@type': 'Country', name: 'Nigeria' },
      knowsLanguage: ['English', 'Igbo', 'Japanese', 'Spanish'],
      worksFor: { '@type': 'Organization', name: 'FlowKeit', url: 'https://flowkeit.com' },
      hasOccupation: {
        '@type': 'Occupation',
        name: site.role,
        occupationLocation: { '@type': 'Country', name: 'Nigeria' },
        skills: 'TypeScript, Go, Python, Node.js, NestJS, GraphQL, PostgreSQL, React, Next.js, AWS, Kubernetes, LLM automation',
      },
      knowsAbout: [
        'Distributed systems',
        'Event-driven architecture',
        'Workflow automation',
        'Applied AI',
        'TypeScript',
        'Go',
        'GraphQL',
        'PostgreSQL',
        'Cloud infrastructure',
      ],
      sameAs: socials.map((s) => s.href),
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" className={`${archivo.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before paint: theme (saved or system) and motion gating, so nothing flashes. */}
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <style>{`:root{--accent:${ACCENT};--accent-ink:${ACCENT_INK_LIGHT}}[data-theme='dark']{--accent-ink:${ACCENT_INK_DARK}}`}</style>
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Analytics />
      </body>
    </html>
  )
}
