import type { Metadata } from 'next'
import { Document } from '@/components/Document'

export const metadata: Metadata = { title: 'Page not found | Agape Consulting' }

export default function NotFound() {
  return (
    <Document lang="en">
      <main className="wrap missing">
        <h1>This page isn&rsquo;t here</h1>
        <p>The link may be old or mistyped. <span lang="zh">这个页面不存在，链接可能已经更改。</span></p>
        <p><a href="/">Go to the home page</a> or <a href="/zh/" lang="zh">返回中文首页</a></p>
      </main>
    </Document>
  )
}
