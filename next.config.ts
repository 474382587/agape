import type { NextConfig } from 'next'

const config: NextConfig = {
  output: 'export', // plain HTML in ./out, hosted on GitHub Pages
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
}

export default config
