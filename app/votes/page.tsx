'use client'

import { useState, useMemo } from 'react'
import { SearchBar } from '@/components/ui/SearchBar'
import { FilterDropdown } from '@/components/ui/FilterDropdown'
import { VoteCard } from '@/components/data/VoteCard'
import { getAllVotes } from '@/lib/fakeData'

export default function VotesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedOutcomes, setSelectedOutcomes] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedYears, setSelectedYears] = useState<string[]>([])

  const allVotes = getAllVotes()

  const filteredVotes = useMemo(() => {
    return allVotes.filter(vote => {
      // Search filter
      if (searchQuery && !vote.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !vote.description.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false
      }

      // Outcome filter
      if (selectedOutcomes.length > 0 && !selectedOutcomes.includes(vote.outcome)) {
        return false
      }

      // Category filter
      if (selectedCategories.length > 0 && !selectedCategories.includes(vote.category)) {
        return false
      }

      // Year filter
      if (selectedYears.length > 0) {
        const voteYear = new Date(vote.date).getFullYear().toString()
        if (!selectedYears.includes(voteYear)) {
          return false
        }
      }

      return true
    })
  }, [allVotes, searchQuery, selectedOutcomes, selectedCategories, selectedYears])

  const outcomeOptions = [
    { value: 'Pass', label: 'Passed' },
    { value: 'Fail', label: 'Failed' },
    { value: 'Tie', label: 'Tie' },
    { value: 'Continued', label: 'Continued/Tabled' }
  ]

  const categoryOptions = [
    { value: 'Infrastructure', label: 'Infrastructure' },
    { value: 'Budget', label: 'Budget' },
    { value: 'Zoning', label: 'Zoning' },
    { value: 'Public Safety', label: 'Public Safety' },
    { value: 'Human Resources', label: 'Human Resources' },
    { value: 'Parks & Recreation', label: 'Parks & Recreation' }
  ]

  const yearOptions = [
    { value: '2024', label: '2024' },
    { value: '2023', label: '2023' },
    { value: '2022', label: '2022' },
    { value: '2021', label: '2021' },
    { value: '2020', label: '2020' }
  ]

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

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <SearchBar
            placeholder="Search votes by title or description..."
            onSearch={setSearchQuery}
            className="w-full"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FilterDropdown
              label="Filter by Outcome"
              options={outcomeOptions}
              selectedValues={selectedOutcomes}
              onSelectionChange={setSelectedOutcomes}
              multiple
            />
            <FilterDropdown
              label="Filter by Category"
              options={categoryOptions}
              selectedValues={selectedCategories}
              onSelectionChange={setSelectedCategories}
              multiple
            />
            <FilterDropdown
              label="Filter by Year"
              options={yearOptions}
              selectedValues={selectedYears}
              onSelectionChange={setSelectedYears}
              multiple
            />
          </div>

          {/* Results Counter */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing {filteredVotes.length} of {allVotes.length} votes
            </p>
            <button
              onClick={() => {
                setSearchQuery('')
                setSelectedOutcomes([])
                setSelectedCategories([])
                setSelectedYears([])
              }}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Clear all filters
            </button>
          </div>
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

        {/* Vote Results Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {searchQuery || selectedOutcomes.length > 0 || selectedCategories.length > 0 || selectedYears.length > 0
              ? 'Filtered Results'
              : 'All Voting Records'}
          </h2>

          {filteredVotes.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No votes found</h3>
              <p className="text-gray-600">Try adjusting your search criteria or clearing filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredVotes.slice(0, 20).map((vote) => (
                <VoteCard
                  key={vote.id}
                  vote={vote}
                  onClick={() => {
                    // Future: Navigate to vote detail page
                    console.log('Navigate to vote:', vote.id)
                  }}
                />
              ))}
            </div>
          )}

          {filteredVotes.length > 20 && (
            <div className="mt-6 text-center">
              <button className="btn-primary">
                Load More Votes ({filteredVotes.length - 20} remaining)
              </button>
            </div>
          )}
        </div>

        {/* Voting Patterns Summary */}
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
      </div>
    </div>
  )
}