import type { MetadataRoute } from 'next'
import { nav } from '@/lib/gym'

export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.SITE_URL
  return site ? [...nav.map(([path]) => path), '/privacy', '/terms'].map(path => ({ url: new URL(path, site).href })) : []
}
