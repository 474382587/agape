import { content } from '@/content'
import { path, type Lang } from '@/content/site'
import { Project } from './Project'
import { Page } from './ui'

export function Work({ lang }: { lang: Lang }) {
  const { work, ui, cases } = content[lang]
  const home = path(lang)
  return (
    <Page
      lang={lang}
      current="/work/"
      links={[{ label: ui.services, href: path(lang, '/services/') }, { label: ui.work, href: path(lang, '/work/') }, { label: ui.about, href: `${home}#about` }]}
      contact={work.contact}
    >
      <section className="case">
        <h1>{work.heading}</h1>
        <p>{work.lead}</p>
        {cases.map((project) => <Project key={project.slug} lang={lang} project={project} />)}
      </section>
    </Page>
  )
}
