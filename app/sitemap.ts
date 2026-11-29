import type { MetadataRoute } from 'next'
import { generateStaticParamsFor, importPage } from 'nextra/pages'
import { pageUrl } from '../lib/site'

// Written once at build time to out/sitemap.xml; the site is a static export.
// hale.ngo/robots.txt, which the landing page writes, points crawlers at it.
export const dynamic = 'force-static'

const pagePaths = generateStaticParamsFor('mdxPath')

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await pagePaths()

  const entries = await Promise.all(
    pages
      .map(({ mdxPath }) => (mdxPath as string[] | undefined) ?? [])
      .filter((mdxPath) => mdxPath.join('/') !== '404')
      .map(async (mdxPath) => {
        const { metadata } = await importPage(mdxPath)
        return {
          url: pageUrl(mdxPath.join('/')),
          // A page's last commit, the date its "Last updated on" line shows.
          ...(metadata.timestamp && { lastModified: new Date(metadata.timestamp) })
        }
      })
  )

  return entries.sort((a, b) => a.url.localeCompare(b.url))
}
