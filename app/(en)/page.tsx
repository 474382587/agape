import { Home } from '@/components/Home'
import { content } from '@/content'
import { pageMetadata } from '@/content/metadata'

export const metadata = pageMetadata('en', '/', content.en.home.meta)

export default function Page() {
  return <Home lang="en" />
}
