import { content } from '@/content'
import { path, type Lang } from '@/content/site'
import type { Case } from '@/content/types'
import { Picture } from './ui'

export function Project({ lang, project }: { lang: Lang; project: Case }) {
  const href = path(lang, `/work/${project.slug}/`)
  return (
    <article className="project">
      <a className="frame" href={href}><Picture {...project.card} /></a>
      <div className="text">
        <h3>{project.name}</h3>
        <p>{project.summary} <a href={href} aria-label={`${content[lang].ui.readCase}: ${project.name}`}>{content[lang].ui.readCase}</a></p>
      </div>
    </article>
  )
}
