import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/contexts/LanguageContext'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CookieBanner from '@/components/ui/CookieBanner'
import SkipLink from '@/components/ui/SkipLink'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.sodapop.th'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'SodaPop — Refreshing Soda Water in 6 Amazing Flavours | โซดาป็อป',
    template: '%s | SodaPop',
  },
  description:
    'SodaPop sparkling soda water comes in 6 natural fruit flavours: Lime, Orange, Watermelon, Yogurt, Blueberry & Strawberry. Zero sugar, 100% refreshing. Order now with fast delivery across Thailand.',
  keywords: [
    'soda water',
    'sparkling water',
    'fruit flavoured soda',
    'zero sugar soda',
    'sodapop',
    'น้ำโซดา',
    'น้ำอัดลม',
    'โซดาผลไม้',
    'ไม่มีน้ำตาล',
    'โซดาป็อป',
    'lime soda',
    'orange soda',
    'watermelon soda',
    'blueberry soda',
    'strawberry soda',
  ],
  authors: [{ name: 'SodaPop' }],
  creator: 'SodaPop',
  publisher: 'SodaPop',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'th_TH',
    url: siteUrl,
    siteName: 'SodaPop',
    title: 'SodaPop — Refreshing Soda Water in 6 Amazing Flavours',
    description:
      'SodaPop sparkling soda water comes in 6 natural fruit flavours: Lime, Orange, Watermelon, Yogurt, Blueberry & Strawberry. Zero sugar, 100% refreshing.',
    images: [
      {
        url: `${siteUrl}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'SodaPop — Colourful sparkling soda water in 6 fruit flavours',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SodaPop — Refreshing Soda Water in 6 Amazing Flavours',
    description:
      'Zero-sugar sparkling soda water in Lime, Orange, Watermelon, Yogurt, Blueberry & Strawberry. Order now with fast Thailand delivery.',
    images: [`${siteUrl}/images/og-image.jpg`],
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      'en-US': `${siteUrl}?lang=en`,
      'th-TH': `${siteUrl}?lang=th`,
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f97316',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'SodaPop',
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/images/logo.png`,
        width: 200,
        height: 60,
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+660989998878',
        contactType: 'customer service',
        availableLanguage: ['English', 'Thai'],
      },
      sameAs: ['https://line.me/R/ti/p/@hjkshj'],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'SodaPop',
      publisher: { '@id': `${siteUrl}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${siteUrl}/?s={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${siteUrl}/#localbusiness`,
      name: 'SodaPop',
      description:
        'Premium sparkling soda water in 6 natural fruit flavours — Lime, Orange, Watermelon, Yogurt, Blueberry, and Strawberry. Zero sugar, 100% refreshing.',
      url: siteUrl,
      telephone: '+660989998878',
      priceRange: '฿35–฿45',
      servesCuisine: 'Beverages',
      currenciesAccepted: 'THB',
      paymentAccepted: 'Cash, Bank Transfer, PromptPay',
      areaServed: {
        '@type': 'Country',
        name: 'Thailand',
      },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Sarabun:wght@300;400;500;700&display=swap"
          as="style"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Sarabun:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <LanguageProvider>
          <SkipLink />
          <Header />
          <main id="main-content" role="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <CookieBanner />
        </LanguageProvider>
      </body>
    </html>
  )
}
