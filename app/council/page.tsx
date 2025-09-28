'use client'

import { useState } from 'react'
import { CouncilMemberCard } from '@/components/data/CouncilMemberCard'
import { SearchBar } from '@/components/ui/SearchBar'
import { getAllCouncilMembers } from '@/lib/fakeData'

export default function CouncilPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedMember, setSelectedMember] = useState<string | null>(null)

  const allMembers = getAllCouncilMembers()

  const filteredMembers = allMembers.filter(member =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.villainPersona?.villainName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.role.toLowerCase().includes(searchQuery.toLowerCase())
  )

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

        {/* Search */}
        <div className="mb-8">
          <SearchBar
            placeholder="Search council members by name, villain persona, or role..."
            onSearch={setSearchQuery}
            className="max-w-md mx-auto"
          />
        </div>

        {/* Council Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredMembers.map((member) => (
            <CouncilMemberCard
              key={member.id}
              member={member}
              onClick={() => {
                // Future: Navigate to member detail page
                console.log('Navigate to member:', member.id)
                setSelectedMember(member.id)
              }}
            />
          ))}
        </div>

        {filteredMembers.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-lg mb-8">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No council members found</h3>
            <p className="text-gray-600">Try adjusting your search criteria.</p>
          </div>
        )}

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