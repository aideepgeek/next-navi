import type { MetadataRoute } from 'next'
import { sections, sectionSlug } from '../lib/navi'

const BASE = 'https://next-navi.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const pages: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/rankings`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/submit`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
  ]
  for (const section of sections) {
    pages.push({
      url: `${BASE}/category/${sectionSlug(section)}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    })
    for (const card of section.cards) {
      pages.push({
        url: `${BASE}/card/${card.id}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.7,
      })
    }
  }
  return pages
}
