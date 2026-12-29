import { content } from '@/content'
import { path, type Lang } from '@/content/site'
import type { Case } from '@/content/types'
import { Page, Picture, Split } from './ui'

export function CaseStudy({ lang, project }: { lang: Lang; project: Case }) {
  const { ui, cases, caseContact } = content[lang]
  const next = cases[(cases.indexOf(project) + 1) % cases.length]
  return (
    <Page
      lang={lang}
      current={`/work/${project.slug}/`}
      links={[{ label: ui.services, href: path(lang, '/services/') }, { label: ui.work, href: path(lang, '/work/') }]}
      contact={caseContact}
    >
      <section className="case">
        <a className="back" href={path(lang, '/work/')}>{ui.allWork}</a>
        <h1>{project.name}</h1>
        <p>{project.lead}</p>
        <dl className="facts">
          {project.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.href ? <a href={fact.href}>{fact.value}</a> : fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className="frame"><Picture {...project.main} priority /></div>
      </section>

      {project.blocks.map((block) => <Split key={block.heading} block={block} />)}

      {project.phone && (
        <section className="mobile">
          <Picture image={project.phone.image} alt={project.phone.alt} />
          <div><h2>{project.phone.heading}</h2><p>{project.phone.text}</p></div>
        </section>
      )}

      {project.second && (
        <section>
          <h2>{project.second.heading}</h2>
          <p className="sub">{project.second.text}</p>
          <div className="frame"><Picture image={project.second.image} alt={project.second.alt} /></div>
        </section>
      )}

      <a className="next" href={path(lang, `/work/${next.slug}/`)}><span>{ui.nextCase}</span>{next.name}</a>
    </Page>
  )
}
