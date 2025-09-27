export default function CouncilPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🦹‍♀️ Cartoon Villain City Council
          </h1>
          <p className="text-xl text-gray-600">
            Meet Santa Ana&apos;s Most Memorable Council Members
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Placeholder for council member cards */}
          <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">👑</div>
            <h3 className="text-lg font-semibold text-purple-900 mb-2">Dr. Budget Buster</h3>
            <p className="text-sm text-purple-700">The Mayor Who Loves Expensive Projects</p>
            <div className="mt-4 text-xs text-purple-600">
              Votes Cast: 1,247 | Attendance: 89%
            </div>
          </div>

          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">🏗️</div>
            <h3 className="text-lg font-semibold text-red-900 mb-2">The Zoning Zealot</h3>
            <p className="text-sm text-red-700">Developer&apos;s Best Friend</p>
            <div className="mt-4 text-xs text-red-600">
              Votes Cast: 1,156 | Attendance: 92%
            </div>
          </div>

          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-lg font-semibold text-green-900 mb-2">Tax Tornado</h3>
            <p className="text-sm text-green-700">Revenue Enhancement Specialist</p>
            <div className="mt-4 text-xs text-green-600">
              Votes Cast: 1,089 | Attendance: 85%
            </div>
          </div>

          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">🚧</div>
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Commissioner Concrete</h3>
            <p className="text-sm text-blue-700">Infrastructure Obsessed</p>
            <div className="mt-4 text-xs text-blue-600">
              Votes Cast: 1,203 | Attendance: 94%
            </div>
          </div>

          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">📋</div>
            <h3 className="text-lg font-semibold text-yellow-900 mb-2">Bureaucrat Supreme</h3>
            <p className="text-sm text-yellow-700">Red Tape Enthusiast</p>
            <div className="mt-4 text-xs text-yellow-600">
              Votes Cast: 1,178 | Attendance: 88%
            </div>
          </div>

          <div className="bg-indigo-50 border-2 border-indigo-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">🎭</div>
            <h3 className="text-lg font-semibold text-indigo-900 mb-2">The Spin Doctor</h3>
            <p className="text-sm text-indigo-700">Public Relations Master</p>
            <div className="mt-4 text-xs text-indigo-600">
              Votes Cast: 1,134 | Attendance: 91%
            </div>
          </div>

          <div className="bg-pink-50 border-2 border-pink-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-lg font-semibold text-pink-900 mb-2">Captain Controversy</h3>
            <p className="text-sm text-pink-700">Drama Generator Extraordinaire</p>
            <div className="mt-4 text-xs text-pink-600">
              Votes Cast: 1,067 | Attendance: 87%
            </div>
          </div>
        </div>

        <div className="mt-12 bg-gray-50 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Council Statistics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">7</div>
              <div className="text-sm text-gray-600">Active Members</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">8,074</div>
              <div className="text-sm text-gray-600">Total Votes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">89.2%</div>
              <div className="text-sm text-gray-600">Avg Attendance</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">598</div>
              <div className="text-sm text-gray-600">Meetings Held</div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            🎬 Phase 2B will bring detailed member profiles with voting histories and evil schemes
          </p>
        </div>
      </div>
    </div>
  )
}