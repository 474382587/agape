import { Work } from '@/components/Work'
import { content } from '@/content'
import { pageMetadata } from '@/content/metadata'

export const metadata = pageMetadata('en', '/work/', content.en.work.meta)

export default function Page() {
  return <Work lang="en" />
}
