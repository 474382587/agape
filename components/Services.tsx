import { content, getCase } from '@/content'
import { path, type Lang } from '@/content/site'
import { Page, Split } from './ui'

export function Services({ lang }: { lang: Lang }) {
  const { services, ui } = content[lang]
  return (
    <Page
      lang={lang}
      current="/services/"
      links={[{ label: ui.services, href: path(lang, '/services/') }, { label: ui.work, href: path(lang, '/work/') }, { label: ui.about, href: `${path(lang)}#about` }]}
      contact={services.contact}
    >
      <section className="case">
        <h1>{services.heading}</h1>
        <p>{services.lead}</p>
        <ul className="jump">
          {services.list.map((service) => <li key={service.id}><a href={`#${service.id}`}>{service.title}</a></li>)}
        </ul>
      </section>

      {services.list.map((service) => {
        const example = service.example && getCase(lang, service.example)
        return (
          <section className="split service" id={service.id} key={service.id}>
            <div className="side">
              <h2>{service.title}</h2>
              <p>{service.lead}</p>
              {example && <p><a href={path(lang, `/work/${example.slug}/`)}>{ui.example}: {example.name}</a></p>}
            </div>
            <div>
              <div className="fit">
                <h3>{ui.goodFit}</h3>
                <ul>{service.when.map((sign) => <li key={sign}>{sign}</li>)}</ul>
              </div>
              <ul className="list">
                {service.includes.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}
              </ul>
            </div>
          </section>
        )
      })}

      <Split block={services.steps} ordered />
      <Split block={services.questions} />
    </Page>
  )
}
