export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          🦹‍♀️ Welcome to Santa Ana CityVotes
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Civic Transparency featuring our Cartoon Villain City Council
        </p>
        <div className="bg-gradient-to-r from-purple-500 to-blue-600 text-white p-6 rounded-lg max-w-4xl mx-auto villain-glow">
          <h2 className="text-2xl font-bold mb-4">🎭 Meet Your Villain Council</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div>
              <strong>👑 Dr. Budget Buster</strong> (Mayor)<br />
              The Mayor Who Loves Expensive Projects
            </div>
            <div>
              <strong>🏗️ The Zoning Zealot</strong> (District 1)<br />
              Developer&apos;s Best Friend
            </div>
            <div>
              <strong>💰 Tax Tornado</strong> (District 2)<br />
              Revenue Enhancement Specialist
            </div>
            <div>
              <strong>🚧 Commissioner Concrete</strong> (District 3)<br />
              Infrastructure Obsessed
            </div>
          </div>
          <div className="text-center mt-4">
            <span className="poc-indicator">POC Demo - 7 Villains Total</span>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="stat-card">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              📊
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">5,916</p>
              <p className="text-gray-600">Total Votes</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              📅
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">598</p>
              <p className="text-gray-600">Meetings</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              🦹‍♀️
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">7</p>
              <p className="text-gray-600">Cartoon Villains</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              📜
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">200</p>
              <p className="text-gray-600">Resolutions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Getting Started */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          🚀 Phase 1A: Foundation Complete!
        </h3>
        <p className="text-gray-600 mb-4">
          The Santa Ana CityVotes POC foundation has been successfully implemented according to the
          IMPLEMENTATION_PHASES.md plan. This includes:
        </p>
        <ul className="list-disc list-inside text-gray-600 space-y-1">
          <li>✅ Next.js 15.5.4 with App Router configured</li>
          <li>✅ TypeScript 5.9.2 and Tailwind CSS 4.1.13 styling system</li>
          <li>✅ Santa Ana blue theming and cartoon villain accents</li>
          <li>✅ Core dependencies installed (Chart.js, Headless UI, Heroicons)</li>
          <li>✅ Comprehensive fake data (5,916 votes, 7 cartoon villains)</li>
        </ul>
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-blue-800">
            <strong>🔄 Current:</strong> Phase 1B - Core Layout & Routing implementation in progress
          </p>
        </div>
      </div>

      {/* Demo Data Preview */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          🎭 Cartoon Villain Council Preview
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="villain-accent">
            <h4 className="font-semibold">👑 Dr. Budget Buster</h4>
            <p className="text-sm text-gray-600">María Elena García - Mayor</p>
            <p className="text-xs italic">&quot;My calculations are PERFECT! *adjusts lab goggles*&quot;</p>
          </div>
          <div className="villain-accent">
            <h4 className="font-semibold">📋 The Zoning Zealot</h4>
            <p className="text-sm text-gray-600">José Antonio Ruiz - District 1</p>
            <p className="text-xs italic">&quot;That&apos;s not according to section 12.3.4!&quot;</p>
          </div>
          <div className="villain-accent">
            <h4 className="font-semibold">🌱 Captain Green Space</h4>
            <p className="text-sm text-gray-600">Ana Isabel Morales - District 2</p>
            <p className="text-xs italic">&quot;Think of the trees! And the bees!&quot;</p>
          </div>
        </div>
      </div>
    </div>
  )
}