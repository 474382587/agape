import { Property } from '@/components/Property'
import { content } from '@/content'
import { pageMetadata } from '@/content/metadata'

export const metadata = pageMetadata('zh', '/property-management/', content.zh.property.meta)

export default function Page() {
  return <Property lang="zh" />
}
