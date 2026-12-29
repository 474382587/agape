import { Property } from '@/components/Property'
import { content } from '@/content'
import { pageMetadata } from '@/content/metadata'

export const metadata = pageMetadata('en', '/property-management/', content.en.property.meta)

export default function Page() {
  return <Property lang="en" />
}
