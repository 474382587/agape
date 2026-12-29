import { Work } from '@/components/Work'
import { content } from '@/content'
import { pageMetadata } from '@/content/metadata'

export const metadata = pageMetadata('zh', '/work/', content.zh.work.meta)

export default function Page() {
  return <Work lang="zh" />
}
