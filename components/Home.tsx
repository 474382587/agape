import { content } from '@/content'
import { path, type Lang } from '@/content/site'
import { Project } from './Project'
import { Heading, Page, Picture, Split } from './ui'

export function Home({ lang }: { lang: Lang }) {
  const { home, ui, cases } = content[lang]
  return (
    <Page
      lang={lang}
      current="/"
      links={[{ label: ui.services, href: path(lang, '/services/') }, { label: ui.work, href: path(lang, '/work/') }, { label: ui.about, href: '#about' }]}
      contact={home.contact}
    >
      <section className="hero">
        <h1><Heading text={home.heading} /></h1>
        <p>{home.lead}</p>
        <a className="button" href="#contact">{home.button}</a>
        <div className="stage">
          <Picture {...home.screen} className="screen" priority />
          <Picture {...home.phone} className="phone" priority />
        </div>
        <p className="caption">{home.caption}</p>
      </section>

      <section id="work">
        <div className="head">
          <h2>{home.workHeading}</h2>
          <a href={path(lang, '/work/')}>{ui.seeAll}</a>
        </div>
        <div className="cards">
          {cases.map((project) => <Project key={project.slug} lang={lang} project={project} />)}
        </div>
      </section>

      <Split block={home.services} id="services" link={{ label: ui.seeServices, href: path(lang, '/services/') }} />

      <section className="split" id="about">
        <div className="side"><h2>{home.about.heading}</h2></div>
        <div className="list">{home.about.text.map((text) => <p key={text}>{text}</p>)}</div>
      </section>
    </Page>
  )
}
