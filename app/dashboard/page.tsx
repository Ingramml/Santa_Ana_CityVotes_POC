export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">
          📊 Santa Ana Votes Dashboard
        </h1>
        <div className="villain-badge">
          🦹‍♀️ Cartoon Villain Council Active
        </div>
      </div>

      {/* Key Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="dashboard-stat-card">
          <div className="flex items-center">
            <div className="stat-icon stat-icon-blue">
              📊
            </div>
            <div className="stat-content">
              <div className="stat-value">5,916</div>
              <div className="stat-label">Total Votes</div>
              <div className="stat-trend stat-trend-up">+127 this month</div>
            </div>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="flex items-center">
            <div className="stat-icon stat-icon-purple">
              🦹‍♀️
            </div>
            <div className="stat-content">
              <div className="stat-value">7</div>
              <div className="stat-label">Active Members</div>
              <div className="stat-trend stat-trend-stable">All active</div>
            </div>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="flex items-center">
            <div className="stat-icon stat-icon-green">
              📅
            </div>
            <div className="stat-content">
              <div className="stat-value">598</div>
              <div className="stat-label">Meetings Held</div>
              <div className="stat-trend stat-trend-stable">Last: 3 days ago</div>
            </div>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="flex items-center">
            <div className="stat-icon stat-icon-red">
              📜
            </div>
            <div className="stat-content">
              <div className="stat-value">200</div>
              <div className="stat-label">Pending Resolutions</div>
              <div className="stat-trend stat-trend-down">12 urgent</div>
            </div>
          </div>
        </div>
      </div>

      {/* Council Overview */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">🎭 Council Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="council-member-mini">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-lg">
              👑
            </div>
            <div>
              <div className="font-semibold text-gray-900">Dr. Budget Buster</div>
              <div className="text-sm text-gray-600">Mayor • 98% attendance</div>
              <div className="text-xs text-green-600">✓ Voted recently</div>
            </div>
          </div>

          <div className="council-member-mini">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-lg">
              🏗️
            </div>
            <div>
              <div className="font-semibold text-gray-900">The Zoning Zealot</div>
              <div className="text-sm text-gray-600">District 1 • 95% attendance</div>
              <div className="text-xs text-green-600">✓ Voted recently</div>
            </div>
          </div>

          <div className="council-member-mini">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-lg">
              💰
            </div>
            <div>
              <div className="font-semibold text-gray-900">Tax Tornado</div>
              <div className="text-sm text-gray-600">District 2 • 92% attendance</div>
              <div className="text-xs text-green-600">✓ Voted recently</div>
            </div>
          </div>

          <div className="council-member-mini">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-lg">
              🚧
            </div>
            <div>
              <div className="font-semibold text-gray-900">Commissioner Concrete</div>
              <div className="text-sm text-gray-600">District 3 • 89% attendance</div>
              <div className="text-xs text-yellow-600">⏳ Pending vote</div>
            </div>
          </div>

          <div className="council-member-mini">
            <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-lg">
              🌱
            </div>
            <div>
              <div className="font-semibold text-gray-900">Captain Green Space</div>
              <div className="text-sm text-gray-600">District 4 • 96% attendance</div>
              <div className="text-xs text-green-600">✓ Voted recently</div>
            </div>
          </div>

          <div className="council-member-mini">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-lg">
              📊
            </div>
            <div>
              <div className="font-semibold text-gray-900">Data Destroyer</div>
              <div className="text-sm text-gray-600">At-Large • 94% attendance</div>
              <div className="text-xs text-green-600">✓ Voted recently</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Feed */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">📈 Recent Activity</h2>
        <div className="space-y-0 divide-y divide-gray-100">
          <div className="activity-item">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-sm">
              ✓
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900">
                Resolution #2024-045 &quot;Downtown Villain Lair Zoning&quot; approved
              </div>
              <div className="text-sm text-gray-600">
                Passed 6-1 with Commissioner Concrete dissenting
              </div>
              <div className="activity-timestamp">2 hours ago</div>
            </div>
          </div>

          <div className="activity-item">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm">
              📅
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900">
                Emergency Council Meeting scheduled
              </div>
              <div className="text-sm text-gray-600">
                Topic: &quot;Anti-Hero Ordinance Amendments&quot; - Friday 2:00 PM
              </div>
              <div className="activity-timestamp">5 hours ago</div>
            </div>
          </div>

          <div className="activity-item">
            <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center text-sm">
              ⏳
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900">
                Budget Amendment #2024-12 under review
              </div>
              <div className="text-sm text-gray-600">
                Dr. Budget Buster proposed $2.5M for &quot;Strategic Evil Infrastructure&quot;
              </div>
              <div className="activity-timestamp">1 day ago</div>
            </div>
          </div>

          <div className="activity-item">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-sm">
              🦹‍♀️
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900">
                New villain council member oath ceremony
              </div>
              <div className="text-sm text-gray-600">
                Captain Green Space sworn in for District 4 representation
              </div>
              <div className="activity-timestamp">3 days ago</div>
            </div>
          </div>

          <div className="activity-item">
            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-sm">
              ❌
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900">
                Motion #2024-038 &quot;Hero Registration Act&quot; defeated
              </div>
              <div className="text-sm text-gray-600">
                Failed 2-5, Tax Tornado and Data Destroyer in favor
              </div>
              <div className="activity-timestamp">1 week ago</div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-gray-100">
          <button className="btn-primary w-full">
            View All Activity →
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">⚡ Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all duration-200">
            <div className="text-center">
              <div className="text-2xl mb-2">🔍</div>
              <div className="text-sm font-medium">Search Votes</div>
            </div>
          </button>

          <button className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all duration-200">
            <div className="text-center">
              <div className="text-2xl mb-2">📊</div>
              <div className="text-sm font-medium">View Analytics</div>
            </div>
          </button>

          <button className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all duration-200">
            <div className="text-center">
              <div className="text-2xl mb-2">📁</div>
              <div className="text-sm font-medium">Export Data</div>
            </div>
          </button>

          <button className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all duration-200">
            <div className="text-center">
              <div className="text-2xl mb-2">⚙️</div>
              <div className="text-sm font-medium">Settings</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}