import type { Metadata } from 'next'
import '@fontsource/barlow-condensed/latin-800.css'
import '@fontsource/space-grotesk/latin-400.css'
import '@fontsource/space-grotesk/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './globals.css'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/shared'
import { gym } from '@/lib/gym'

const siteUrl = process.env.SITE_URL
export const metadata: Metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl) }),
  title: { default: gym.name + ' | Strength & Conditioning', template: '%s | ' + gym.name },
  description: 'Explore training, membership fees and gym visits at ' + gym.name + '.',
  openGraph: {
    type: 'website', siteName: gym.name, title: gym.name + ' | Strength & Conditioning',
    description: gym.tagline,
    ...(siteUrl && { images: [gym.heroImage] }),
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    '@context': 'https://schema.org', '@type': 'ExerciseGym', name: gym.name,
    description: gym.tagline, url: siteUrl, telephone: gym.phone || undefined,
    address: gym.address || undefined, openingHours: gym.hours.length ? gym.hours : undefined,
    sameAs: gym.social.length ? gym.social.map(item => item.url) : undefined,
  }
  return <html lang="en-IN"><body>
    <a className="skip" href="#content">Skip to content</a>
    <Navigation />
    <main id="content">{children}</main>
    <Footer />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
  </body></html>
}
