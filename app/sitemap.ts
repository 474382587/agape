import type { MetadataRoute } from 'next'
import { content } from '@/content'
import { path, site, type Lang } from '@/content/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/services/', '/property-management/', '/work/', ...content.en.cases.map((c) => `/work/${c.slug}/`)]
  const langs: Lang[] = ['en', 'zh']
  return pages.flatMap((page) => langs.map((lang) => ({ url: site.url + path(lang, page) })))
}
