import { Home } from '@/components/Home'
import { content } from '@/content'
import { pageMetadata } from '@/content/metadata'

export const metadata = pageMetadata('zh', '/', content.zh.home.meta)

export default function Page() {
  return <Home lang="zh" />
}
