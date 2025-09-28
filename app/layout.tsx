import type { Metadata } from 'next'
import './globals.css'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Santa Ana Votes - Cartoon Villain City Council Transparency',
  description: 'Track Santa Ana City Council voting records featuring cartoon villain council members for civic transparency demonstration.',
  keywords: 'Santa Ana, city council, voting records, civic transparency, cartoon villains, POC',
  authors: [{ name: 'Santa Ana Votes Team' }],
  openGraph: {
    title: 'Santa Ana Votes - Cartoon Villain Council',
    description: 'Complete transparency into Santa Ana City Council with memorable cartoon villain personas',
    url: 'https://santa-ana-votes.vercel.app',
    siteName: 'Santa Ana Votes',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Santa Ana Votes',
    description: 'Track Santa Ana City Council voting records and transparency',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen flex flex-col" suppressHydrationWarning={true}>
        <Navigation />
        <main className="flex-1 container mx-auto px-4 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}