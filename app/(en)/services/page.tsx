import { Services } from '@/components/Services'
import { content } from '@/content'
import { pageMetadata } from '@/content/metadata'

export const metadata = pageMetadata('en', '/services/', content.en.services.meta)

export default function Page() {
  return <Services lang="en" />
}
