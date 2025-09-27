export default function AnalyticsPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            📈 Villain Analytics Dashboard
          </h1>
          <p className="text-xl text-gray-600">
            Deep insights into 12 years of cartoon council chaos
          </p>
        </div>

        {/* Key Performance Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-blue-600">89.2%</div>
            <div className="text-sm text-blue-700">Avg Attendance</div>
            <div className="text-xs text-blue-600 mt-1">↑ 3.2% vs last year</div>
          </div>
          <div className="bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-green-600">$2.4B</div>
            <div className="text-sm text-green-700">Budget Approved</div>
            <div className="text-xs text-green-600 mt-1">47% for evil schemes</div>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-purple-600">73.4%</div>
            <div className="text-sm text-purple-700">Vote Success Rate</div>
            <div className="text-xs text-purple-600 mt-1">Budget Buster leading</div>
          </div>
          <div className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-red-600">1,847</div>
            <div className="text-sm text-red-700">Dramatic Moments</div>
            <div className="text-xs text-red-600 mt-1">Captain Controversy: 1,203</div>
          </div>
        </div>

        {/* Voting Trends Chart Placeholder */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Voting Trends Over Time</h2>
          <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Chart.js Integration Coming Soon</h3>
            <p className="text-gray-600 mb-4">
              Phase 3A will implement interactive charts showing:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
              <div>• Monthly voting patterns</div>
              <div>• Budget allocation trends</div>
              <div>• Council member agreement rates</div>
              <div>• Emergency session frequency</div>
            </div>
          </div>
        </div>

        {/* Council Performance Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Individual Performance</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-white rounded border">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">👑</span>
                  <span className="font-medium">Dr. Budget Buster</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-green-600">94.7% Success Rate</div>
                  <div className="text-xs text-gray-500">1,247 votes cast</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-white rounded border">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🚧</span>
                  <span className="font-medium">Commissioner Concrete</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-green-600">91.2% Success Rate</div>
                  <div className="text-xs text-gray-500">1,203 votes cast</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-white rounded border">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">📋</span>
                  <span className="font-medium">Bureaucrat Supreme</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-yellow-600">78.9% Success Rate</div>
                  <div className="text-xs text-gray-500">1,178 votes cast</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-white rounded border">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">⚡</span>
                  <span className="font-medium">Captain Controversy</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-red-600">63.4% Success Rate</div>
                  <div className="text-xs text-gray-500">1,067 votes cast</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Coalition Analysis</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-700 mb-2">The Development Alliance</h4>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-xl">🏗️💰🚧</span>
                  <span className="text-sm text-gray-600">Zealot + Tax Tornado + Concrete</span>
                </div>
                <div className="bg-white p-2 rounded text-xs">
                  <strong>Vote Together:</strong> 84.3% of the time<br/>
                  <strong>Focus:</strong> Infrastructure & revenue projects
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-700 mb-2">The Chaos Coalition</h4>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-xl">⚡🎭👑</span>
                  <span className="text-sm text-gray-600">Controversy + Spin Doctor + Budget Buster</span>
                </div>
                <div className="bg-white p-2 rounded text-xs">
                  <strong>Vote Together:</strong> 71.8% of the time<br/>
                  <strong>Focus:</strong> Dramatic initiatives & grand schemes
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-700 mb-2">The Lone Bureaucrat</h4>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-xl">📋</span>
                  <span className="text-sm text-gray-600">Bureaucrat Supreme (Independent)</span>
                </div>
                <div className="bg-white p-2 rounded text-xs">
                  <strong>Swing Vote:</strong> 43% of tie-breaking decisions<br/>
                  <strong>Focus:</strong> Procedural compliance & documentation
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trending Topics */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">🔥 Trending Evil Schemes</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Giant Laser Projects</span>
                <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">HOT</span>
              </div>
              <div className="text-2xl font-bold text-red-600">↑ 347%</div>
              <div className="text-xs text-gray-600">Mentions in last 6 months</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Moat Construction</span>
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">RISING</span>
              </div>
              <div className="text-2xl font-bold text-yellow-600">↑ 123%</div>
              <div className="text-xs text-gray-600">Budget allocations YoY</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Evil Architecture</span>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">STABLE</span>
              </div>
              <div className="text-2xl font-bold text-blue-600">↑ 12%</div>
              <div className="text-xs text-gray-600">Zoning approvals steady</div>
            </div>
          </div>
        </div>

        {/* Export and Advanced Features Preview */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <div className="text-4xl mb-4">🚀</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Advanced Analytics Coming Soon</h3>
          <p className="text-gray-600 mb-4">Phase 3B and 3C will introduce:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
            <div>📊 Interactive Chart.js visualizations</div>
            <div>📈 Real-time voting predictions</div>
            <div>📋 PDF export capabilities</div>
            <div>🎯 Custom dashboard widgets</div>
            <div>📱 Mobile analytics app</div>
            <div>🤖 AI-powered coalition detection</div>
            <div>📅 Meeting outcome forecasting</div>
            <div>💾 Historical data comparisons</div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            🎛️ Phase 3 series will transform this into an interactive analytics powerhouse
          </p>
        </div>
      </div>
    </div>
  )
}