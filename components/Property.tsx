import { content } from '@/content'
import { path, type Lang } from '@/content/site'
import { Heading, Page, Picture, Split } from './ui'

export function Property({ lang }: { lang: Lang }) {
  const { property, ui } = content[lang]
  return (
    <Page
      lang={lang}
      current="/property-management/"
      links={[{ label: ui.features, href: '#features' }, { label: ui.steps, href: '#steps' }, { label: ui.work, href: path(lang, '/work/') }]}
      contact={property.contact}
    >
      <section className="hero">
        <h1><Heading text={property.heading} /></h1>
        <p>{property.lead}</p>
        <a className="button" href="#contact">{property.button}</a>
        <div className="stage single"><Picture {...property.screen} className="screen" priority /></div>
        <p className="caption">{property.caption}</p>
      </section>
      <Split block={property.features} id="features" />
      <Split block={property.steps} id="steps" ordered />
    </Page>
  )
}
