export default function VotesPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            📊 Council Voting Records
          </h1>
          <p className="text-xl text-gray-600">
            Track every vote from our cartoon villain council
          </p>
        </div>

        {/* Voting Statistics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-green-600">3,547</div>
            <div className="text-sm text-green-700">Unanimous Votes</div>
            <div className="text-xs text-green-600 mt-1">59.9% of all votes</div>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-red-600">1,423</div>
            <div className="text-sm text-red-700">Split Decisions</div>
            <div className="text-xs text-red-600 mt-1">24.0% of all votes</div>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-yellow-600">946</div>
            <div className="text-sm text-yellow-700">Close Calls (4-3)</div>
            <div className="text-xs text-yellow-600 mt-1">16.0% of all votes</div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-blue-600">5,916</div>
            <div className="text-sm text-blue-700">Total Votes</div>
            <div className="text-xs text-blue-600 mt-1">2012-2024</div>
          </div>
        </div>

        {/* Recent Votes Preview */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Controversial Votes</h2>
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-gray-900">
                  Resolution 2024-089: Approve $47M Villain Lair Renovation
                </h3>
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">FAILED 3-4</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Dr. Budget Buster&apos;s proposal to renovate city hall with secret tunnels and a moat
              </p>
              <div className="flex space-x-2 text-xs">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded">YES: Budget Buster, Concrete, Zealot</span>
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded">NO: Tax Tornado, Bureaucrat, Spin Doctor, Controversy</span>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-gray-900">
                  Ordinance 2024-156: Mandatory Evil Laugh Training for Staff
                </h3>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">PASSED 5-2</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                The Spin Doctor&apos;s initiative to improve city employee theatrical performance
              </p>
              <div className="flex space-x-2 text-xs">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded">YES: Spin Doctor, Controversy, Bureaucrat, Budget Buster, Zealot</span>
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded">NO: Tax Tornado, Concrete</span>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-gray-900">
                  Resolution 2024-134: Install Giant Laser on City Hall
                </h3>
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">TABLED</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Captain Controversy&apos;s proposal for &quot;enhanced security measures&quot;
              </p>
              <div className="flex space-x-2 text-xs">
                <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded">Motion to table by Bureaucrat Supreme (procedural concerns)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Voting Patterns */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Villain Voting Patterns</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Most Agreeable Duo</h3>
              <div className="flex items-center space-x-3">
                <div className="text-2xl">🏗️💰</div>
                <div>
                  <div className="font-medium">Zoning Zealot & Tax Tornado</div>
                  <div className="text-sm text-gray-600">Vote together 87% of the time</div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Biggest Rivals</h3>
              <div className="flex items-center space-x-3">
                <div className="text-2xl">👑📋</div>
                <div>
                  <div className="font-medium">Dr. Budget Buster & Bureaucrat Supreme</div>
                  <div className="text-sm text-gray-600">Oppose each other 73% of the time</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            📈 Phase 2C will add interactive voting charts and detailed vote analysis
          </p>
        </div>
      </div>
    </div>
  )
}