import type { Metadata } from 'next'
import './globals.css'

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
      <body className="bg-gray-50 min-h-screen">
        <nav className="bg-santa-ana-blue-900 text-white shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-bold">
                  🏛️ Santa Ana Votes
                </h1>
                <span className="ml-2 text-sm bg-purple-600 px-2 py-1 rounded-full">
                  Cartoon Villain Council POC
                </span>
              </div>
              <div className="hidden md:block">
                <div className="flex space-x-6">
                  <a href="/dashboard" className="hover:text-santa-ana-blue-200 transition-colors">
                    Dashboard
                  </a>
                  <a href="/council" className="hover:text-santa-ana-blue-200 transition-colors">
                    Villain Council
                  </a>
                  <a href="/votes" className="hover:text-santa-ana-blue-200 transition-colors">
                    Votes
                  </a>
                  <a href="/meetings" className="hover:text-santa-ana-blue-200 transition-colors">
                    Meetings
                  </a>
                  <a href="/analytics" className="hover:text-santa-ana-blue-200 transition-colors">
                    Analytics
                  </a>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <main className="container mx-auto px-4 py-8">
          {children}
        </main>

        <footer className="bg-gray-800 text-white py-8 mt-16">
          <div className="container mx-auto px-4 text-center">
            <p className="text-gray-300">
              Santa Ana CityVotes POC - Demonstrating Civic Transparency with Cartoon Villain Council Members
            </p>
            <p className="text-sm text-gray-400 mt-2">
              🦹‍♀️ Featuring Dr. Budget Buster, The Zoning Zealot, Captain Green Space & More!
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}