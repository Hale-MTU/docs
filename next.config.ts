import nextra from 'nextra'
import { remarkMkdocsCompat } from './lib/remark-mkdocs-compat'

const withNextra = nextra({
  defaultShowCopyCode: true,
  search: {
    codeblocks: false
  },
  mdxOptions: {
    format: 'md',
    remarkPlugins: [remarkMkdocsCompat]
  }
})

export default withNextra({
  output: 'export',
  // The site is served at hale.ngo/docs: GitHub Pages serves this repository, named
  // docs, as a project site under the organization's domain. Next.js puts the base
  // path in front of every route, link and asset.
  basePath: '/docs',
  // Every page is written as <path>/index.html. GitHub Pages then serves /how-to and
  // /features/scales, the links the app opens, without a <path>.html file sitting next
  // to a <path>/ folder of navigation data.
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    unoptimized: true
  }
})
