import type { Metadata } from 'next'
import { path, site, type Lang } from './site'
import type { Meta } from './types'

export function pageMetadata(lang: Lang, current: string, meta: Meta): Metadata {
  const url = path(lang, current)
  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: url,
      languages: { en: path('en', current), zh: path('zh', current), 'x-default': path('en', current) },
    },
    openGraph: { type: 'website', siteName: site.name, url, title: meta.title, description: meta.description, images: [{ url: '/share.png', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image' },
  }
}
