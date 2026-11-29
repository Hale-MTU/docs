import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import './globals.css'
import logo from '../docs/assets/images/hale-mark.png'
import { siteUrl } from '../lib/site'
import { PlausibleAnalytics } from './plausible'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Hale docs',
    template: '%s - Hale docs'
  },
  description:
    'Documentation for OpenVitals, OpenWatch and OpenBridge, the free, offline health apps for Android published by Hale MTÜ.',
  openGraph: {
    title: 'Hale docs',
    description:
      'Documentation for OpenVitals, OpenWatch and OpenBridge, the free, offline health apps for Android published by Hale MTÜ.',
    siteName: 'Hale',
    url: `${siteUrl}/`
  }
}

const navbar = (
  <Navbar
    logo={
      <span className="openvitals-brand">
        <img src={logo.src} alt="" width="28" height="28" />
        <b>Hale</b>
        <span>docs</span>
      </span>
    }
    projectLink="https://github.com/Hale-MTU/docs"
  />
)

const footer = (
  <Footer>
    <span>
      <a href="https://hale.ngo">Hale MTÜ</a>: OpenVitals, OpenWatch and OpenBridge documentation
      {' · '}
      <a href="https://hale.ngo/en/privacy/">Website privacy</a>
    </span>
  </Footer>
)

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head color={{ hue: 175, saturation: 55, lightness: 35 }}>
        <PlausibleAnalytics />
      </Head>
      <body>
        <Layout
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/Hale-MTU/docs/blob/main/docs"
          editLink="Edit this page"
          feedback={{ link: 'https://github.com/Hale-MTU/docs/issues/new' }}
          footer={footer}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
