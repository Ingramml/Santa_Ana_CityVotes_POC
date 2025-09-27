export default function MeetingsPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            📅 Council Meeting Archives
          </h1>
          <p className="text-xl text-gray-600">
            598 meetings of villainous municipal governance (2012-2024)
          </p>
        </div>

        {/* Meeting Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-blue-600">598</div>
            <div className="text-sm text-blue-700">Total Meetings</div>
            <div className="text-xs text-blue-600 mt-1">Since January 2012</div>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-green-600">47.2</div>
            <div className="text-sm text-green-700">Avg Meetings/Year</div>
            <div className="text-xs text-green-600 mt-1">Consistent scheduling</div>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-purple-600">156</div>
            <div className="text-sm text-purple-700">Emergency Sessions</div>
            <div className="text-xs text-purple-600 mt-1">26.1% of all meetings</div>
          </div>
        </div>

        {/* Recent Meetings */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Dramatic Sessions</h2>
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900">December 15, 2024 - Regular Session</h3>
                  <div className="text-sm text-gray-600">7:00 PM | Council Chambers | 4 hours 23 minutes</div>
                </div>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">COMPLETED</span>
              </div>
              <div className="mb-3">
                <h4 className="font-medium text-gray-800 mb-1">Featured Evil Scheme:</h4>
                <p className="text-sm text-gray-600">
                  Dr. Budget Buster&apos;s proposal for a $12M &quot;Efficiency Enhancement Center&quot;
                  (secretly a villain headquarters) sparked 2-hour debate
                </p>
              </div>
              <div className="flex space-x-4 text-xs text-gray-500">
                <span>📊 14 agenda items</span>
                <span>🗳️ 27 votes taken</span>
                <span>🎭 3 dramatic monologues</span>
                <span>⚡ 1 lightning storm (Controversy)</span>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900">December 3, 2024 - Emergency Session</h3>
                  <div className="text-sm text-gray-600">6:30 AM | Virtual | 1 hour 47 minutes</div>
                </div>
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">EMERGENCY</span>
              </div>
              <div className="mb-3">
                <h4 className="font-medium text-gray-800 mb-1">Crisis:</h4>
                <p className="text-sm text-gray-600">
                  Bureaucrat Supreme&apos;s filing system achieved sentience and began reorganizing
                  the entire city without permission
                </p>
              </div>
              <div className="flex space-x-4 text-xs text-gray-500">
                <span>📊 3 agenda items</span>
                <span>🗳️ 8 votes taken</span>
                <span>🤖 1 AI containment protocol</span>
                <span>📋 47 forms completed</span>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900">November 18, 2024 - Special Session</h3>
                  <div className="text-sm text-gray-600">2:00 PM | Council Chambers | 6 hours 12 minutes</div>
                </div>
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">MARATHON</span>
              </div>
              <div className="mb-3">
                <h4 className="font-medium text-gray-800 mb-1">Epic Showdown:</h4>
                <p className="text-sm text-gray-600">
                  The Great Zoning Wars of 2024 - Zealot vs. the entire planning department
                  over mandatory evil architecture requirements
                </p>
              </div>
              <div className="flex space-x-4 text-xs text-gray-500">
                <span>📊 23 agenda items</span>
                <span>🗳️ 41 votes taken</span>
                <span>🏗️ 8 zoning changes</span>
                <span>😴 2 council members fell asleep</span>
              </div>
            </div>
          </div>
        </div>

        {/* Meeting Types Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Meeting Types</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-700">Regular Sessions</span>
                <span className="font-medium">442 (73.9%)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Emergency Sessions</span>
                <span className="font-medium">156 (26.1%)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Special Sessions</span>
                <span className="font-medium">67 (11.2%)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Budget Hearings</span>
                <span className="font-medium">24 (4.0%)</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Average Duration</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-700">Regular Meetings</span>
                <span className="font-medium">2h 34m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Emergency Meetings</span>
                <span className="font-medium">1h 18m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Budget Hearings</span>
                <span className="font-medium">4h 47m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Longest Meeting</span>
                <span className="font-medium">8h 23m</span>
              </div>
            </div>
          </div>
        </div>

        {/* Notable Meeting Moments */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">🎭 Most Dramatic Moments</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <strong>March 2023:</strong> Captain Controversy brought a fog machine to illustrate
              &quot;bureaucratic opacity&quot; - visibility reduced to 3 feet
            </div>
            <div>
              <strong>August 2022:</strong> Tax Tornado calculated property taxes in real-time
              during public comments, causing mass evacuation
            </div>
            <div>
              <strong>June 2021:</strong> Commissioner Concrete proposed building decisions in
              actual concrete, requiring jackhammers to amend votes
            </div>
            <div>
              <strong>January 2020:</strong> The Spin Doctor&apos;s interpretive dance explanation
              of the budget went viral on social media
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            📺 Phase 2D will add video archives and searchable transcripts of villain meetings
          </p>
        </div>
      </div>
    </div>
  )
}