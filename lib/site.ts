// Where the site is served: the docs are a section of hale.ngo, under the base path
// next.config.ts sets. Next.js puts the base path in front of links and assets, but
// not into an absolute URL, so the canonical links and the sitemap build theirs here.
export const siteUrl = 'https://hale.ngo/docs'

/** The address of a page: '' for the home, 'openwatch/watches' for a page below it. */
export function pageUrl(path: string): string {
  return path ? `${siteUrl}/${path}/` : `${siteUrl}/`
}
