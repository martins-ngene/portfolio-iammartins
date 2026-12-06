import type { MetadataRoute } from 'next'
import { site } from '@/lib/content'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: 'Martins',
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0f2a44',
    theme_color: '#0f2a44',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
  }
}
