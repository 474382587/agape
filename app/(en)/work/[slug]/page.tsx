import { notFound } from 'next/navigation'
import { CaseStudy } from '@/components/CaseStudy'
import { content, getCase } from '@/content'
import { pageMetadata } from '@/content/metadata'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => content.en.cases.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props) {
  const project = getCase('en', (await params).slug)
  return project ? pageMetadata('en', `/work/${project.slug}/`, project.meta) : {}
}

export default async function Page({ params }: Props) {
  const project = getCase('en', (await params).slug)
  if (!project) notFound()
  return <CaseStudy lang="en" project={project} />
}
