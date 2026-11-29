import { generateStaticParamsFor, importPage } from 'nextra/pages'
import { pageUrl } from '../../lib/site'
import { useMDXComponents as getMDXComponents } from '../../mdx-components'

type PageProps = {
  params: Promise<{
    mdxPath?: string[]
  }>
}

export const generateStaticParams = generateStaticParamsFor('mdxPath')

export async function generateMetadata(props: PageProps) {
  const params = await props.params
  const { metadata } = await importPage(params.mdxPath)
  const path = (params.mdxPath ?? []).join('/')
  const url = pageUrl(path)

  // Each page names its own address as the canonical one, and shares under it.
  return {
    ...metadata,
    alternates: { canonical: url },
    openGraph: {
      title: path ? metadata.title : 'Hale docs',
      description: metadata.description,
      siteName: 'Hale',
      url
    }
  }
}

const Wrapper = getMDXComponents().wrapper!

export default async function Page(props: PageProps) {
  const params = await props.params
  const { default: MDXContent, toc, metadata, sourceCode } = await importPage(
    params.mdxPath
  )

  return (
    <Wrapper toc={toc} metadata={metadata} sourceCode={sourceCode}>
      <MDXContent {...props} params={params} />
    </Wrapper>
  )
}
