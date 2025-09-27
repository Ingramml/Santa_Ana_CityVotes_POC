import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-xl">🏛️</span>
              <h3 className="text-lg font-bold">Santa Ana CityVotes</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Demonstrating civic transparency with our cartoon villain city council members.
              A proof-of-concept for municipal government accountability.
            </p>
            <div className="flex items-center space-x-2">
              <span className="bg-purple-600 px-2 py-1 rounded text-xs">POC Demo</span>
              <span className="text-sm text-gray-400">
                🦹‍♀️ Featuring Dr. Budget Buster, The Zoning Zealot & More!
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2">
              <li><Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors">Dashboard</Link></li>
              <li><Link href="/council" className="text-gray-300 hover:text-white transition-colors">Villain Council</Link></li>
              <li><Link href="/votes" className="text-gray-300 hover:text-white transition-colors">Votes</Link></li>
              <li><Link href="/meetings" className="text-gray-300 hover:text-white transition-colors">Meetings</Link></li>
              <li><Link href="/analytics" className="text-gray-300 hover:text-white transition-colors">Analytics</Link></li>
            </ul>
          </div>

          {/* Project Info */}
          <div>
            <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
              Project Info
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>📊 5,916 Fake Votes</li>
              <li>📅 598 Meetings (2012-2024)</li>
              <li>🦹‍♀️ 7 Cartoon Villains</li>
              <li>📜 200 Resolutions</li>
              <li>⚡ Built with Next.js 15</li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                Santa Ana CityVotes POC - Civic Transparency Demo Platform
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Implementation per Santa_Ana_website_plans/IMPLEMENTATION_PHASES.md
              </p>
            </div>
            <div className="mt-4 md:mt-0 text-center md:text-right">
              <p className="text-gray-400 text-sm">
                🚀 Deployed on Vercel | 🎭 Powered by Cartoon Villains
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}