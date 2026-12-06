import type { MetadataRoute } from 'next'
import { site } from '@/lib/content'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date('2026-12-06'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
