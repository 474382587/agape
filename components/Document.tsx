import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import { site, type Lang } from '@/content/site'
import '@/app/globals.css'

const geist = localFont({ src: '../assets/geist.woff2', weight: '100 900', variable: '--font-geist' })

const company = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#company`,
  name: site.name,
  legalName: site.legalName,
  url: `${site.url}/`,
  logo: `${site.url}/logo.png`,
  image: `${site.url}/share.png`,
  email: site.email,
  telephone: site.phoneLink,
  address: { '@type': 'PostalAddress', addressLocality: 'Vancouver', addressRegion: 'BC', addressCountry: 'CA' },
  areaServed: 'Metro Vancouver',
  knowsLanguage: ['en', 'zh'],
}

export function Document({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang === 'zh' ? 'zh-CN' : 'en-CA'} className={geist.variable}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(company) }} />
      </body>
    </html>
  )
}
