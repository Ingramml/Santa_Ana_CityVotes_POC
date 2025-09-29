# Phase 2: Core Features & Functionality - Detailed Implementation Plan

## **Phase Overview**
**Reference:** [IMPLEMENTATION_PHASES.md](../../phase1/plan/IMPLEMENTATION_PHASES.md) - Phase 2: Core Features & Functionality
**Reference:** [VERCEL_WEBSITE_POC_ROADMAP.md](../../phase1/plan/VERCEL_WEBSITE_POC_ROADMAP.md) - Phase 2: Core Features & Functionality (Week 2)

Phase 2 transforms the foundational infrastructure from Phase 1 into a fully functional civic transparency platform. This phase implements all core user-facing features including the dashboard, council member profiles, vote search interface, and meeting browser using our comprehensive fake data system.

### **Key Goals**
- Build complete homepage dashboard with interactive statistics
- Create individual council member profile pages showcasing cartoon villain personas
- Implement advanced vote search and filtering interface
- Develop meeting browser with chronological navigation
- Establish foundation for Phase 3 analytics features

### **Expected Duration:** 8 development days
### **Complexity:** High
### **Priority:** Critical (core user experience)

## **Dependencies**

### **Phase 1 Prerequisites**
- ✅ **Phase 1A**: Next.js infrastructure and Vercel setup
- ✅ **Phase 1B**: Navigation, routing, and layout components
- ✅ **Phase 1C**: Data integration layer and API functions

### **Required Phase 1 Assets**
- ✅ Complete TypeScript interface definitions (`lib/types.ts`)
- ✅ API abstraction layer (`lib/api.ts`) with all data loading functions
- ✅ Navigation component with all routes accessible
- ✅ Comprehensive fake data integration (5,916 votes, 598 meetings, 7 cartoon villains)

### **Reference Documents**
- ✅ [IMPLEMENTATION_PHASES.md](../../phase1/plan/IMPLEMENTATION_PHASES.md) - Phase architecture and cross-references
- ✅ [VERCEL_WEBSITE_POC_ROADMAP.md](../../phase1/plan/VERCEL_WEBSITE_POC_ROADMAP.md) - Technical specifications and code examples
- ✅ [CLAUDE.md](/Users/michaelingram/Documents/GitHub/Santa_Ana_CityVotes_POC/CLAUDE.md) - Project constraints and guidelines

## **Detailed Task Breakdown**

### **Phase 2A: Homepage Dashboard Implementation**
**⏱️ Duration: Days 4-5 | 🔥 Complexity: High | 🎯 Priority: Critical**

#### **Task 2A.1: Dashboard Statistics Components**
**Estimated Time:** 4-5 hours

**Actions:**
- Implement dashboard statistics grid using Tailwind
- Create reusable StatCard component
- Integrate with `getDashboardStats()` API function
- Add loading states and error handling

**Implementation:**
```typescript
// components/dashboard/DashboardStats.tsx
import { DashboardStats as StatsType } from '@/lib/types'
import { ChartBarIcon, CalendarIcon, UserGroupIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

interface StatCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  trend?: {
    value: number
    label: string
    positive: boolean
  }
}

function StatCard({ title, value, icon, trend }: StatCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <div className="flex items-center justify-center h-8 w-8 rounded-md bg-blue-500 text-white">
            {icon}
          </div>
        </div>
        <div className="ml-5 w-0 flex-1">
          <dl>
            <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
            <dd className="flex items-baseline">
              <div className="text-2xl font-semibold text-gray-900">
                {typeof value === 'number' ? value.toLocaleString() : value}
              </div>
              {trend && (
                <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                  trend.positive ? 'text-green-600' : 'text-red-600'
                }`}>
                  {trend.positive ? '+' : ''}{trend.value}%
                  <span className="ml-1 text-gray-500 font-normal">{trend.label}</span>
                </div>
              )}
            </dd>
          </dl>
        </div>
      </div>
    </div>
  )
}

export function DashboardStats({ stats }: { stats: StatsType }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Total Votes"
        value={stats.totalVotes} // Will show 5,916 from our generated data
        icon={<ChartBarIcon className="w-5 h-5" />}
        trend={{ value: 15, label: 'this year', positive: true }}
      />
      <StatCard
        title="Council Meetings"
        value={stats.totalMeetings} // Will show 598 from our generated data
        icon={<CalendarIcon className="w-5 h-5" />}
        trend={{ value: 8, label: 'this year', positive: true }}
      />
      <StatCard
        title="Cartoon Villains"
        value="7 Active"
        icon={<UserGroupIcon className="w-5 h-5" />}
      />
      <StatCard
        title="Data Quality"
        value={`${stats.dataAccuracy}%`}
        icon={<CheckCircleIcon className="w-5 h-5" />}
        trend={{ value: 2, label: 'improved', positive: true }}
      />
    </div>
  )
}
```

**Deliverables:**
- ✅ Reusable StatCard component with hover effects
- ✅ Dashboard statistics grid showing real data
- ✅ Loading and error states for statistics
- ✅ Responsive design for all screen sizes

**Acceptance Criteria:**
- Statistics load real numbers from fake data (5,916 votes, 598 meetings)
- Cards are visually appealing with proper spacing
- Loading states appear while data is being fetched
- Responsive grid works on mobile, tablet, and desktop

#### **Task 2A.2: Council Composition Overview**
**Estimated Time:** 3-4 hours

**Actions:**
- Create council member grid component
- Integrate cartoon villain personas
- Add member role indicators and status
- Implement hover effects and basic interactions

**Implementation:**
```typescript
// components/dashboard/CouncilComposition.tsx
import { CouncilMember } from '@/lib/types'
import Image from 'next/image'
import Link from 'next/link'

interface CouncilCompositionProps {
  members: CouncilMember[]
}

function MemberCard({ member }: { member: CouncilMember }) {
  return (
    <Link
      href={`/council/${member.id}`}
      className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow border border-gray-200 group"
    >
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          <Image
            src={member.photoUrl}
            alt={`${member.name}${member.villainPersona ? ` (${member.villainPersona.villainName})` : ''}`}
            width={64}
            height={64}
            className="rounded-full border-2 border-gray-200 group-hover:border-blue-300 transition-colors"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">
            {member.name}
          </p>
          <p className="text-sm text-gray-500 truncate">
            {member.role}
            {member.district && ` - District ${member.district}`}
          </p>
          {member.villainPersona && (
            <p className="text-xs text-purple-600 font-medium truncate">
              "{member.villainPersona.villainName}"
            </p>
          )}
        </div>
        <div className="flex-shrink-0">
          <div className={`w-3 h-3 rounded-full ${
            member.active ? 'bg-green-400' : 'bg-gray-300'
          }`} />
        </div>
      </div>
    </Link>
  )
}

export function CouncilComposition({ members }: CouncilCompositionProps) {
  const activeMbers = members.filter(m => m.active)
  const villainCount = activeMbers.filter(m => m.villainPersona).length

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Cartoon Villain Council Composition
        </h2>
        <div className="text-sm text-gray-500">
          {villainCount} active villains plotting
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {activeMbers.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>
      <div className="mt-4 text-center">
        <Link
          href="/council"
          className="text-blue-600 hover:text-blue-500 font-medium text-sm"
        >
          View all villain profiles →
        </Link>
      </div>
    </div>
  )
}
```

**Deliverables:**
- ✅ Council member grid with cartoon villain theming
- ✅ Member cards with photos, roles, and villain personas
- ✅ Active/inactive status indicators
- ✅ Links to individual member profile pages

**Acceptance Criteria:**
- All 7 cartoon villain council members display correctly
- Villain personas show properly with names and themes
- Cards link to individual member pages (Phase 2B)
- Responsive grid layout works on all devices

#### **Task 2A.3: Recent Activity Feed**
**Estimated Time:** 3-4 hours

**Actions:**
- Create recent votes activity component
- Display vote outcomes with visual indicators
- Add date formatting and relative time display
- Include links to detailed vote pages

**Implementation:**
```typescript
// components/dashboard/RecentActivity.tsx
import { Vote } from '@/lib/types'
import Link from 'next/link'
import { ClockIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline'

interface RecentActivityProps {
  votes: Vote[]
}

function VoteOutcomeIcon({ outcome }: { outcome: Vote['outcome'] }) {
  switch (outcome) {
    case 'Pass':
      return <CheckCircleIcon className="w-5 h-5 text-green-500" />
    case 'Fail':
      return <XCircleIcon className="w-5 h-5 text-red-500" />
    case 'Tie':
      return <ClockIcon className="w-5 h-5 text-yellow-500" />
    default:
      return <ClockIcon className="w-5 h-5 text-gray-400" />
  }
}

function formatRelativeTime(date: string): string {
  const now = new Date()
  const voteDate = new Date(date)
  const diffInDays = Math.floor((now.getTime() - voteDate.getTime()) / (1000 * 60 * 60 * 24))

  if (diffInDays === 0) return 'Today'
  if (diffInDays === 1) return 'Yesterday'
  if (diffInDays < 7) return `${diffInDays} days ago`
  if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`
  return `${Math.floor(diffInDays / 30)} months ago`
}

export function RecentActivity({ votes }: RecentActivityProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
      <h2 className="text-lg font-semibold text-gray-900 mb-6">
        Recent Villainous Activity
      </h2>
      <div className="space-y-4">
        {votes.map((vote) => (
          <Link
            key={vote.id}
            href={`/votes/${vote.id}`}
            className="block hover:bg-gray-50 p-3 rounded-md transition-colors border border-transparent hover:border-gray-200"
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-1">
                <VoteOutcomeIcon outcome={vote.outcome} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {vote.title}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {vote.outcome} • {vote.tallyAyes} Aye, {vote.tallyNoes} No
                  {vote.tallyAbstain > 0 && `, ${vote.tallyAbstain} Abstain`}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {formatRelativeTime(vote.date)} • Meeting {vote.meetingId}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-6 text-center">
        <Link
          href="/votes"
          className="text-blue-600 hover:text-blue-500 font-medium text-sm"
        >
          View all votes and evil schemes →
        </Link>
      </div>
    </div>
  )
}
```

**Deliverables:**
- ✅ Recent activity feed with vote outcomes
- ✅ Visual indicators for Pass/Fail/Tie/Continued
- ✅ Relative time formatting (e.g., "3 days ago")
- ✅ Links to detailed vote pages

**Acceptance Criteria:**
- Shows most recent 10 votes from fake data
- Vote outcomes display with appropriate colors and icons
- Relative time displays correctly for all dates
- Links navigate to vote detail pages (Phase 2C implementation)

#### **Task 2A.4: Quick Search Component**
**Estimated Time:** 2-3 hours

**Actions:**
- Create global search input component
- Implement real-time search suggestions
- Add search shortcuts and filtering options
- Connect to vote search API from Phase 1C

**Implementation:**
```typescript
// components/dashboard/QuickSearch.tsx
'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { getVotes } from '@/lib/api'
import { Vote } from '@/lib/types'

export function QuickSearch() {
  const [searchTerm, setSearchTerm] = useState('')
  const [suggestions, setSuggestions] = useState<Vote[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    if (searchTerm.length < 2) {
      setSuggestions([])
      return
    }

    const searchVotes = async () => {
      setIsLoading(true)
      try {
        const votes = await getVotes({ searchTerm })
        setSuggestions(votes.slice(0, 5)) // Show top 5 suggestions
      } catch (error) {
        console.error('Search error:', error)
        setSuggestions([])
      } finally {
        setIsLoading(false)
      }
    }

    const debounceTimer = setTimeout(searchVotes, 300)
    return () => clearTimeout(debounceTimer)
  }, [searchTerm])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      router.push(`/votes?search=${encodeURIComponent(searchTerm.trim())}`)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Search Villainous Votes
      </h2>
      <form onSubmit={handleSearch} className="relative">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by topic, evil plan, or council villain..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {isLoading && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
            </div>
          )}
        </div>

        {/* Search Suggestions */}
        {suggestions.length > 0 && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg">
            {suggestions.map((vote) => (
              <button
                key={vote.id}
                type="button"
                onClick={() => router.push(`/votes/${vote.id}`)}
                className="w-full text-left px-4 py-2 hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
              >
                <p className="text-sm font-medium text-gray-900 truncate">
                  {vote.title}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {vote.outcome} • {new Date(vote.date).toLocaleDateString()}
                </p>
              </button>
            ))}
          </div>
        )}
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        {['Budget', 'Zoning', 'Public Safety', 'Parks', 'Transportation'].map((tag) => (
          <button
            key={tag}
            onClick={() => router.push(`/votes?search=${tag}`)}
            className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-full hover:bg-blue-100 transition-colors"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  )
}
```

**Deliverables:**
- ✅ Global search input with real-time suggestions
- ✅ Debounced search to prevent excessive API calls
- ✅ Quick search tags for common topics
- ✅ Integration with vote search functionality

**Acceptance Criteria:**
- Search suggestions appear within 500ms of typing
- Suggestions link to individual vote pages
- Search form redirects to full search page with query
- Quick tags work for common search terms

#### **Task 2A.5: Complete Homepage Integration**
**Estimated Time:** 2-3 hours

**Actions:**
- Integrate all dashboard components into homepage
- Add loading states for the entire dashboard
- Implement error boundaries and fallback UI
- Add page metadata and SEO optimization

**Implementation:**
```typescript
// app/page.tsx - Complete homepage dashboard
import { Suspense } from 'react'
import { Metadata } from 'next'
import { getDashboardStats, getRecentVotes, getCouncilMembers } from '@/lib/api'
import { DashboardStats } from '@/components/dashboard/DashboardStats'
import { CouncilComposition } from '@/components/dashboard/CouncilComposition'
import { RecentActivity } from '@/components/dashboard/RecentActivity'
import { QuickSearch } from '@/components/dashboard/QuickSearch'

export const metadata: Metadata = {
  title: 'Dashboard - Santa Ana Votes',
  description: 'Track Santa Ana City Council voting records, cartoon villain council members, and civic transparency.',
}

function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow p-6 animate-pulse">
            <div className="h-8 w-8 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-8 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-lg shadow p-6 animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/4 mb-6"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="h-20 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    </div>
  )
}

async function DashboardContent() {
  try {
    const [stats, recentVotes, councilMembers] = await Promise.all([
      getDashboardStats(),
      getRecentVotes(10),
      getCouncilMembers()
    ])

    return (
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Santa Ana Votes Dashboard
          </h1>
          <p className="mt-3 text-xl text-gray-500">
            Tracking the villainous schemes of our cartoon council
          </p>
        </div>

        <DashboardStats stats={stats} />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2">
            <CouncilComposition members={councilMembers} />
          </div>
          <div className="space-y-8">
            <QuickSearch />
          </div>
        </div>

        <RecentActivity votes={recentVotes} />
      </div>
    )
  } catch (error) {
    console.error('Dashboard error:', error)
    throw error
  }
}

export default function HomePage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  )
}
```

**Deliverables:**
- ✅ Complete homepage with all dashboard components
- ✅ Loading skeletons for better UX
- ✅ Error boundaries with fallback UI
- ✅ SEO optimization with proper metadata

**Acceptance Criteria:**
- Homepage loads all real data within 3 seconds
- Loading states appear immediately
- Error states display user-friendly messages
- SEO metadata is properly configured

**🛑 Stopping Point 2A:** Complete dashboard with all components integrated and functional

---

### **Phase 2B: Council Member Profile Pages**
**⏱️ Duration: Days 6-7 | 🔥 Complexity: High | 🎯 Priority: High**

#### **Task 2B.1: Individual Member Profile Layout**
**Estimated Time:** 3-4 hours

**Actions:**
- Create dynamic route for individual council members
- Implement member profile header with villain persona
- Add member statistics and contact information
- Include term information and status indicators

**Implementation:**
```typescript
// app/council/[member]/page.tsx - Individual member profile
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCouncilMember, getMemberVotes } from '@/lib/api'
import { MemberHeader } from '@/components/council/MemberHeader'
import { VillainPersonaCard } from '@/components/council/VillainPersonaCard'
import { MemberStats } from '@/components/council/MemberStats'
import { VotingPatternChart } from '@/components/council/VotingPatternChart'
import { VoteHistory } from '@/components/council/VoteHistory'

interface PageProps {
  params: { member: string }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const member = await getCouncilMember(params.member)
    return {
      title: `${member.name}${member.villainPersona ? ` (${member.villainPersona.villainName})` : ''} - Santa Ana Council`,
      description: `Profile and voting record for ${member.name}, ${member.role} of Santa Ana City Council.`,
    }
  } catch {
    return {
      title: 'Council Member Not Found - Santa Ana Votes',
    }
  }
}

export default async function MemberProfile({ params }: PageProps) {
  try {
    const member = await getCouncilMember(params.member)
    const memberVotes = await getMemberVotes(params.member)

    return (
      <div className="space-y-8">
        <MemberHeader member={member} />

        {member.villainPersona && (
          <VillainPersonaCard persona={member.villainPersona} member={member} />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <VotingPatternChart votes={memberVotes} member={member} />
            <VoteHistory votes={memberVotes} member={member} />
          </div>
          <div className="space-y-8">
            <MemberStats member={member} votes={memberVotes} />
          </div>
        </div>
      </div>
    )
  } catch (error) {
    console.error('Error loading member profile:', error)
    notFound()
  }
}
```

**Deliverables:**
- ✅ Dynamic routes for all 7 council members
- ✅ Member profile layout with responsive design
- ✅ SEO metadata generation per member
- ✅ Error handling with 404 pages

**Acceptance Criteria:**
- All member URLs (`/council/[member-id]`) work correctly
- Page metadata includes member name and villain persona
- Layout is responsive on all devices
- 404 page appears for invalid member IDs

#### **Task 2B.2: Villain Persona Integration**
**Estimated Time:** 4-5 hours

**Actions:**
- Create villain persona card component
- Display villain names, evil plans, and catchphrases
- Add personality traits and backstory information
- Include visual theming for villain characters

**Implementation:**
```typescript
// components/council/VillainPersonaCard.tsx
import { VillainPersona, CouncilMember } from '@/lib/types'
import { SparklesIcon, BoltIcon, FireIcon } from '@heroicons/react/24/outline'

interface VillainPersonaCardProps {
  persona: VillainPersona
  member: CouncilMember
}

function AlignmentIcon({ alignment }: { alignment: VillainPersona['alignment'] }) {
  switch (alignment) {
    case 'Chaotic Evil':
      return <FireIcon className="w-5 h-5 text-red-500" />
    case 'Lawful Evil':
      return <BoltIcon className="w-5 h-5 text-purple-500" />
    case 'Neutral Evil':
      return <SparklesIcon className="w-5 h-5 text-gray-500" />
  }
}

function PowerLevelMeter({ level }: { level: number }) {
  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm text-gray-600">Power Level:</span>
      <div className="flex-1 bg-gray-200 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-purple-500 to-red-500 h-2 rounded-full transition-all"
          style={{ width: `${Math.min(level, 100)}%` }}
        />
      </div>
      <span className="text-sm font-medium text-gray-900">{level}/100</span>
    </div>
  )
}

export function VillainPersonaCard({ persona, member }: VillainPersonaCardProps) {
  return (
    <div className="bg-gradient-to-br from-purple-50 to-red-50 rounded-lg border-2 border-purple-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-purple-900 mb-1">
            "{persona.villainName}"
          </h2>
          <div className="flex items-center space-x-2">
            <AlignmentIcon alignment={persona.alignment} />
            <span className="text-sm font-medium text-gray-700">
              {persona.alignment}
            </span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Villain Status</p>
          <p className="text-sm font-medium text-purple-700">Active & Plotting</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Evil Plan</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {persona.evilPlan}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Catchphrase</h3>
            <blockquote className="text-purple-700 font-medium text-sm italic">
              "{persona.catchphrase}"
            </blockquote>
          </div>
        </div>

        <div className="space-y-4">
          <PowerLevelMeter level={persona.powerLevel} />

          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Villainous Backstory</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {persona.backstory}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-purple-200">
        <p className="text-xs text-purple-600 text-center">
          Remember: This is a cartoon villain persona for demonstration purposes.
          Real council member {member.name} serves the community with dedication.
        </p>
      </div>
    </div>
  )
}
```

**Deliverables:**
- ✅ Villain persona cards with themed styling
- ✅ Evil plans, catchphrases, and power levels
- ✅ Visual alignment indicators and backstories
- ✅ Clear disclaimer about fictional nature

**Acceptance Criteria:**
- All 7 villain personas display correctly
- Cards are visually distinct from regular content
- Power level meters animate smoothly
- Disclaimer clearly indicates fictional nature

#### **Task 2B.3: Member Statistics Component**
**Estimated Time:** 3-4 hours

**Actions:**
- Calculate voting statistics per member
- Show voting patterns and agreement rates
- Display attendance and participation metrics
- Add visual indicators for key statistics

**Implementation:**
```typescript
// components/council/MemberStats.tsx
import { CouncilMember, Vote } from '@/lib/types'
import { CheckCircleIcon, XCircleIcon, MinusCircleIcon, ClockIcon } from '@heroicons/react/24/outline'

interface MemberStatsProps {
  member: CouncilMember
  votes: Vote[]
}

function calculateMemberStats(member: CouncilMember, votes: Vote[]) {
  const memberVotes = votes.map(vote => vote.memberVotes[member.id]).filter(Boolean)
  const total = memberVotes.length

  if (total === 0) return null

  const aye = memberVotes.filter(v => v.position === 'Aye').length
  const no = memberVotes.filter(v => v.position === 'No').length
  const abstain = memberVotes.filter(v => v.position === 'Abstain').length
  const absent = memberVotes.filter(v => v.position === 'Absent').length
  const recused = memberVotes.filter(v => v.position === 'Recused').length

  const attendance = ((total - absent) / total) * 100
  const participationRate = ((aye + no) / total) * 100
  const ayeRate = (aye / (aye + no)) * 100

  return {
    total,
    aye,
    no,
    abstain,
    absent,
    recused,
    attendance,
    participationRate,
    ayeRate
  }
}

function StatItem({
  icon,
  label,
  value,
  description,
  color = 'text-gray-600'
}: {
  icon: React.ReactNode
  label: string
  value: string | number
  description?: string
  color?: string
}) {
  return (
    <div className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
      <div className={`flex-shrink-0 ${color}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900">{label}</p>
        <p className="text-lg font-semibold text-gray-900">{value}</p>
        {description && (
          <p className="text-xs text-gray-500 mt-1">{description}</p>
        )}
      </div>
    </div>
  )
}

export function MemberStats({ member, votes }: MemberStatsProps) {
  const stats = calculateMemberStats(member, votes)

  if (!stats) {
    return (
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Voting Statistics
        </h3>
        <p className="text-gray-500">No voting data available</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">
        Villainous Statistics
      </h3>

      <div className="space-y-1">
        <StatItem
          icon={<CheckCircleIcon className="w-5 h-5" />}
          label="Total Votes Cast"
          value={stats.total.toLocaleString()}
          description="Opportunities for evil schemes"
          color="text-blue-600"
        />

        <StatItem
          icon={<CheckCircleIcon className="w-5 h-5" />}
          label="Aye Votes"
          value={`${stats.aye} (${stats.ayeRate.toFixed(1)}%)`}
          description="Supporting villainous plans"
          color="text-green-600"
        />

        <StatItem
          icon={<XCircleIcon className="w-5 h-5" />}
          label="No Votes"
          value={`${stats.no} (${(100 - stats.ayeRate).toFixed(1)}%)`}
          description="Rejecting heroic proposals"
          color="text-red-600"
        />

        <StatItem
          icon={<MinusCircleIcon className="w-5 h-5" />}
          label="Abstentions"
          value={stats.abstain}
          description="Strategic neutrality"
          color="text-yellow-600"
        />

        <StatItem
          icon={<ClockIcon className="w-5 h-5" />}
          label="Attendance Rate"
          value={`${stats.attendance.toFixed(1)}%`}
          description="Present for scheming"
          color="text-purple-600"
        />

        <StatItem
          icon={<CheckCircleIcon className="w-5 h-5" />}
          label="Participation Rate"
          value={`${stats.participationRate.toFixed(1)}%`}
          description="Active in decisions"
          color="text-indigo-600"
        />
      </div>

      {member.villainPersona && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="bg-purple-50 rounded-lg p-3">
            <p className="text-sm text-purple-700">
              <strong>Villain Effectiveness:</strong> Based on attendance and participation,
              {member.villainPersona.villainName} ranks as a{' '}
              {stats.attendance > 90 ? 'Master' : stats.attendance > 70 ? 'Competent' : 'Apprentice'} villain.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
```

**Deliverables:**
- ✅ Comprehensive voting statistics per member
- ✅ Attendance and participation metrics
- ✅ Visual icons and color coding
- ✅ Villain-themed statistics interpretation

**Acceptance Criteria:**
- Statistics calculate correctly from vote data
- All metrics display with appropriate formatting
- Villain effectiveness assessment shows properly
- Component handles edge cases (no data, etc.)

#### **Task 2B.4: Vote History Timeline**
**Estimated Time:** 4-5 hours

**Actions:**
- Create chronological vote history component
- Show individual vote positions and outcomes
- Add filtering and pagination for large datasets
- Include links to detailed vote information

**Implementation:**
```typescript
// components/council/VoteHistory.tsx
'use client'

import { useState } from 'react'
import { CouncilMember, Vote } from '@/lib/types'
import Link from 'next/link'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

interface VoteHistoryProps {
  member: CouncilMember
  votes: Vote[]
}

function VotePositionBadge({ position }: { position: string }) {
  const styles = {
    'Aye': 'bg-green-100 text-green-800',
    'No': 'bg-red-100 text-red-800',
    'Abstain': 'bg-yellow-100 text-yellow-800',
    'Absent': 'bg-gray-100 text-gray-800',
    'Recused': 'bg-purple-100 text-purple-800'
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
      styles[position as keyof typeof styles] || 'bg-gray-100 text-gray-800'
    }`}>
      {position}
    </span>
  )
}

function OutcomeBadge({ outcome }: { outcome: Vote['outcome'] }) {
  const styles = {
    'Pass': 'bg-green-50 text-green-700 border-green-200',
    'Fail': 'bg-red-50 text-red-700 border-red-200',
    'Tie': 'bg-yellow-50 text-yellow-700 border-yellow-200',
    'Continued': 'bg-gray-50 text-gray-700 border-gray-200'
  }

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded border text-xs font-medium ${
      styles[outcome] || 'bg-gray-50 text-gray-700 border-gray-200'
    }`}>
      {outcome}
    </span>
  )
}

export function VoteHistory({ member, votes }: VoteHistoryProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [filterPosition, setFilterPosition] = useState<string>('all')
  const itemsPerPage = 10

  // Filter votes where member participated
  const memberVotes = votes.filter(vote => vote.memberVotes[member.id])

  // Apply position filter
  const filteredVotes = filterPosition === 'all'
    ? memberVotes
    : memberVotes.filter(vote => vote.memberVotes[member.id]?.position === filterPosition)

  // Sort by date (newest first)
  const sortedVotes = filteredVotes.sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  // Pagination
  const totalPages = Math.ceil(sortedVotes.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedVotes = sortedVotes.slice(startIndex, startIndex + itemsPerPage)

  const positionCounts = {
    all: memberVotes.length,
    Aye: memberVotes.filter(v => v.memberVotes[member.id]?.position === 'Aye').length,
    No: memberVotes.filter(v => v.memberVotes[member.id]?.position === 'No').length,
    Abstain: memberVotes.filter(v => v.memberVotes[member.id]?.position === 'Abstain').length,
    Absent: memberVotes.filter(v => v.memberVotes[member.id]?.position === 'Absent').length,
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Villainous Voting History
        </h3>
        <div className="text-sm text-gray-500">
          {filteredVotes.length} votes
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        {Object.entries(positionCounts).map(([position, count]) => (
          <button
            key={position}
            onClick={() => {
              setFilterPosition(position)
              setCurrentPage(1)
            }}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filterPosition === position
                ? 'bg-blue-100 text-blue-800'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {position === 'all' ? 'All' : position} ({count})
          </button>
        ))}
      </div>

      {/* Vote List */}
      <div className="space-y-4">
        {paginatedVotes.map((vote) => {
          const memberVote = vote.memberVotes[member.id]
          return (
            <Link
              key={vote.id}
              href={`/votes/${vote.id}`}
              className="block border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 mb-2 truncate">
                    {vote.title}
                  </h4>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {vote.description}
                  </p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>{new Date(vote.date).toLocaleDateString()}</span>
                    <span>•</span>
                    <span>Meeting {vote.meetingId}</span>
                    <span>•</span>
                    <span>Item {vote.agendaItemNumber}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2 ml-4">
                  <VotePositionBadge position={memberVote.position} />
                  <OutcomeBadge outcome={vote.outcome} />
                  {memberVote.recusalReason && (
                    <span className="text-xs text-purple-600 max-w-24 truncate">
                      Recused: {memberVote.recusalReason}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-md border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            <span className="text-sm text-gray-700">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-md border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
          <div className="text-sm text-gray-500">
            Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredVotes.length)} of {filteredVotes.length}
          </div>
        </div>
      )}
    </div>
  )
}
```

**Deliverables:**
- ✅ Chronological vote history with pagination
- ✅ Position filtering (Aye, No, Abstain, etc.)
- ✅ Vote outcome indicators and links
- ✅ Responsive design with mobile optimization

**Acceptance Criteria:**
- Vote history loads all member votes correctly
- Filtering works for all vote positions
- Pagination handles large datasets efficiently
- Links navigate to individual vote detail pages

**🛑 Stopping Point 2B:** Complete council member profiles with villain personas and voting history

---

### **Phase 2C: Vote Search Interface Implementation**
**⏱️ Duration: Days 8-9 | 🔥 Complexity: High | 🎯 Priority: High**

#### **Task 2C.1: Advanced Search Form**
**Estimated Time:** 4-5 hours

**Actions:**
- Create comprehensive search form component
- Implement date range, member, and outcome filtering
- Add search input with real-time results
- Include export functionality buttons

**Implementation:**
```typescript
// components/votes/VoteSearchForm.tsx
'use client'

import { useState } from 'react'
import { VoteFilters, CouncilMember } from '@/lib/types'
import { CalendarIcon, UserGroupIcon, ChartBarIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline'

interface VoteSearchFormProps {
  members: CouncilMember[]
  onSearch: (filters: VoteFilters) => void
  onExport: (format: 'csv' | 'pdf') => void
  loading?: boolean
}

export function VoteSearchForm({ members, onSearch, onExport, loading = false }: VoteSearchFormProps) {
  const [filters, setFilters] = useState<VoteFilters>({})

  const handleFilterChange = (newFilters: Partial<VoteFilters>) => {
    const updatedFilters = { ...filters, ...newFilters }
    setFilters(updatedFilters)
    onSearch(updatedFilters)
  }

  const clearFilters = () => {
    setFilters({})
    onSearch({})
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Search Villainous Votes & Evil Schemes
        </h2>
        {loading && (
          <div className="flex items-center space-x-2 text-blue-600">
            <div className="animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
            <span className="text-sm">Searching...</span>
          </div>
        )}
      </div>

      {/* Search Input */}
      <div className="mb-6">
        <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
          Search by topic, description, or evil plan
        </label>
        <input
          id="search"
          type="text"
          value={filters.searchTerm || ''}
          onChange={(e) => handleFilterChange({ searchTerm: e.target.value })}
          placeholder="Enter keywords like 'budget', 'zoning', 'world domination'..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Filter Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Date Range Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <CalendarIcon className="w-4 h-4 inline mr-1" />
            Date Range
          </label>
          <div className="space-y-2">
            <input
              type="date"
              value={filters.dateRange?.start?.toISOString().split('T')[0] || ''}
              onChange={(e) => {
                const start = e.target.value ? new Date(e.target.value) : undefined
                handleFilterChange({
                  dateRange: start ? { ...filters.dateRange, start } : undefined
                })
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
            <input
              type="date"
              value={filters.dateRange?.end?.toISOString().split('T')[0] || ''}
              onChange={(e) => {
                const end = e.target.value ? new Date(e.target.value) : undefined
                handleFilterChange({
                  dateRange: end ? { ...filters.dateRange, end } : undefined
                })
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>
        </div>

        {/* Member Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <UserGroupIcon className="w-4 h-4 inline mr-1" />
            Council Villains
          </label>
          <select
            multiple
            value={filters.members || []}
            onChange={(e) => {
              const selectedMembers = Array.from(e.target.selectedOptions, option => option.value)
              handleFilterChange({ members: selectedMembers.length > 0 ? selectedMembers : undefined })
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            size={Math.min(members.length, 4)}
          >
            {members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
                {member.villainPersona && ` (${member.villainPersona.villainName})`}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple villains</p>
        </div>

        {/* Outcome Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <ChartBarIcon className="w-4 h-4 inline mr-1" />
            Vote Outcome
          </label>
          <select
            value={filters.outcome || ''}
            onChange={(e) => handleFilterChange({ outcome: e.target.value || undefined })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All Outcomes</option>
            <option value="Pass">Pass (Evil Succeeds)</option>
            <option value="Fail">Fail (Heroes Win)</option>
            <option value="Tie">Tie (Stalemate)</option>
            <option value="Continued">Continued (Postponed Schemes)</option>
          </select>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 sm:space-x-4">
        <div className="flex items-center space-x-2">
          <button
            onClick={clearFilters}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
          >
            Clear All Filters
          </button>
          {Object.keys(filters).length > 0 && (
            <span className="text-sm text-gray-500">
              {Object.keys(filters).length} filter{Object.keys(filters).length !== 1 ? 's' : ''} active
            </span>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => onExport('csv')}
            className="flex items-center px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors"
          >
            <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
            Export CSV
          </button>
          <button
            onClick={() => onExport('pdf')}
            className="flex items-center px-4 py-2 text-sm font-medium text-purple-700 bg-purple-50 rounded-md hover:bg-purple-100 transition-colors"
          >
            <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Quick Filter Tags */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <p className="text-sm font-medium text-gray-700 mb-3">Quick Searches:</p>
        <div className="flex flex-wrap gap-2">
          {[
            'Budget', 'Zoning', 'Public Safety', 'Parks', 'Transportation',
            'Housing', 'Environment', 'Development', 'Infrastructure'
          ].map((tag) => (
            <button
              key={tag}
              onClick={() => handleFilterChange({ searchTerm: tag })}
              className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-full hover:bg-blue-100 transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
```

**Deliverables:**
- ✅ Comprehensive search form with all filter types
- ✅ Date range, member selection, and outcome filtering
- ✅ Real-time search with loading states
- ✅ Export buttons for CSV and PDF functionality

**Acceptance Criteria:**
- All filter types work correctly with the search API
- Form is responsive and accessible
- Loading states appear during search operations
- Quick filter tags provide shortcuts for common searches

#### **Task 2C.2: Search Results Display**
**Estimated Time:** 4-5 hours

**Actions:**
- Create search results component with sorting options
- Display vote cards with key information
- Add pagination for large result sets
- Include result count and filtering indicators

**Implementation:**
```typescript
// components/votes/SearchResults.tsx
'use client'

import { useState } from 'react'
import { Vote, VoteFilters } from '@/lib/types'
import Link from 'next/link'
import {
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  CalendarIcon,
  ChevronUpDownIcon
} from '@heroicons/react/24/outline'

interface SearchResultsProps {
  votes: Vote[]
  loading: boolean
  filters: VoteFilters
}

type SortField = 'date' | 'title' | 'outcome'
type SortDirection = 'asc' | 'desc'

function VoteCard({ vote }: { vote: Vote }) {
  const outcomeStyles = {
    Pass: 'bg-green-50 border-green-200 text-green-800',
    Fail: 'bg-red-50 border-red-200 text-red-800',
    Tie: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    Continued: 'bg-gray-50 border-gray-200 text-gray-800'
  }

  const OutcomeIcon = {
    Pass: CheckCircleIcon,
    Fail: XCircleIcon,
    Tie: ClockIcon,
    Continued: ClockIcon
  }[vote.outcome]

  return (
    <Link
      href={`/votes/${vote.id}`}
      className="block bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md hover:border-gray-300 transition-all"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-medium text-gray-900 mb-2 line-clamp-2">
            {vote.title}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-3 mb-3">
            {vote.description}
          </p>
        </div>
        <div className="flex-shrink-0 ml-4">
          <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
            outcomeStyles[vote.outcome]
          }`}>
            <OutcomeIcon className="w-4 h-4 mr-1" />
            {vote.outcome}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <CalendarIcon className="w-4 h-4 mr-1" />
            {new Date(vote.date).toLocaleDateString()}
          </div>
          <div>Meeting {vote.meetingId}</div>
          <div>Item {vote.agendaItemNumber}</div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-green-600">{vote.tallyAyes} Aye</span>
          <span className="text-red-600">{vote.tallyNoes} No</span>
          {vote.tallyAbstain > 0 && (
            <span className="text-yellow-600">{vote.tallyAbstain} Abstain</span>
          )}
        </div>
      </div>

      {vote.qualityScore < 80 && (
        <div className="mt-3 px-3 py-1 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-700">
          Data Quality: {vote.qualityScore}% - Some villain schemes may be incomplete
        </div>
      )}
    </Link>
  )
}

function SearchResultsHeader({
  count,
  filters,
  sortField,
  sortDirection,
  onSort
}: {
  count: number
  filters: VoteFilters
  sortField: SortField
  sortDirection: SortDirection
  onSort: (field: SortField) => void
}) {
  const activeFilters = Object.entries(filters).filter(([key, value]) => {
    if (key === 'dateRange') return value?.start || value?.end
    if (key === 'members') return value && value.length > 0
    return value
  })

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Search Results
          </h2>
          <p className="text-sm text-gray-600">
            Found {count.toLocaleString()} villainous votes
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">Sort by:</span>
          {(['date', 'title', 'outcome'] as SortField[]).map((field) => (
            <button
              key={field}
              onClick={() => onSort(field)}
              className={`flex items-center px-3 py-1 rounded text-sm font-medium transition-colors ${
                sortField === field
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {field.charAt(0).toUpperCase() + field.slice(1)}
              {sortField === field && (
                <ChevronUpDownIcon className="w-4 h-4 ml-1" />
              )}
            </button>
          ))}
        </div>
      </div>

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-gray-500">Active filters:</span>
          {activeFilters.map(([key, value]) => (
            <span
              key={key}
              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700"
            >
              {key === 'searchTerm' && `"${value}"`}
              {key === 'outcome' && `Outcome: ${value}`}
              {key === 'members' && `${(value as string[]).length} member${(value as string[]).length !== 1 ? 's' : ''}`}
              {key === 'dateRange' && 'Date range'}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export function SearchResults({ votes, loading, filters }: SearchResultsProps) {
  const [sortField, setSortField] = useState<SortField>('date')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 20

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
    setCurrentPage(1)
  }

  // Sort votes
  const sortedVotes = [...votes].sort((a, b) => {
    let aValue: string | number
    let bValue: string | number

    switch (sortField) {
      case 'date':
        aValue = new Date(a.date).getTime()
        bValue = new Date(b.date).getTime()
        break
      case 'title':
        aValue = a.title.toLowerCase()
        bValue = b.title.toLowerCase()
        break
      case 'outcome':
        aValue = a.outcome
        bValue = b.outcome
        break
      default:
        return 0
    }

    if (sortDirection === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
    }
  })

  // Pagination
  const totalPages = Math.ceil(sortedVotes.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedVotes = sortedVotes.slice(startIndex, startIndex + itemsPerPage)

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-lg p-6 animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    )
  }

  if (votes.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
        <ClockIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No villainous votes found
        </h3>
        <p className="text-gray-600">
          Try adjusting your search filters to find more evil schemes.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <SearchResultsHeader
        count={votes.length}
        filters={filters}
        sortField={sortField}
        sortDirection={sortDirection}
        onSort={handleSort}
      />

      <div className="space-y-4">
        {paginatedVotes.map((vote) => (
          <VoteCard key={vote.id} vote={vote} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            Previous
          </button>

          <div className="flex items-center space-x-1">
            {[...Array(Math.min(5, totalPages))].map((_, i) => {
              const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    currentPage === pageNum
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              )
            })}
          </div>

          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}
```

**Deliverables:**
- ✅ Search results with sortable columns
- ✅ Vote cards showing key information and outcomes
- ✅ Pagination for large result sets
- ✅ Loading states and empty state handling

**Acceptance Criteria:**
- Results display correctly with all vote information
- Sorting works for date, title, and outcome fields
- Pagination handles large datasets efficiently
- Loading and empty states provide good user feedback

#### **Task 2C.3: Complete Vote Search Page Integration**
**Estimated Time:** 2-3 hours

**Actions:**
- Integrate search form and results components
- Add URL state management for shareable searches
- Implement export functionality placeholders
- Add page metadata and SEO optimization

**Implementation:**
```typescript
// app/votes/page.tsx - Complete vote search page
'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { getVotes, getCouncilMembers } from '@/lib/api'
import { Vote, VoteFilters, CouncilMember } from '@/lib/types'
import { VoteSearchForm } from '@/components/votes/VoteSearchForm'
import { SearchResults } from '@/components/votes/SearchResults'

export default function VotesPage() {
  const [votes, setVotes] = useState<Vote[]>([])
  const [allVotes, setAllVotes] = useState<Vote[]>([])
  const [members, setMembers] = useState<CouncilMember[]>([])
  const [filters, setFilters] = useState<VoteFilters>({})
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)

  const searchParams = useSearchParams()
  const router = useRouter()

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [votesData, membersData] = await Promise.all([
          getVotes(),
          getCouncilMembers()
        ])
        setAllVotes(votesData)
        setVotes(votesData)
        setMembers(membersData)

        // Parse URL parameters
        const urlFilters: VoteFilters = {}
        const searchTerm = searchParams.get('search')
        const outcome = searchParams.get('outcome')
        const memberIds = searchParams.get('members')?.split(',')

        if (searchTerm) urlFilters.searchTerm = searchTerm
        if (outcome) urlFilters.outcome = outcome as Vote['outcome']
        if (memberIds) urlFilters.members = memberIds

        if (Object.keys(urlFilters).length > 0) {
          setFilters(urlFilters)
          handleSearch(urlFilters)
        }
      } catch (error) {
        console.error('Error loading data:', error)
      } finally {
        setInitialLoading(false)
      }
    }

    loadInitialData()
  }, [searchParams])

  const handleSearch = async (newFilters: VoteFilters) => {
    setLoading(true)
    setFilters(newFilters)

    try {
      const results = await getVotes(newFilters)
      setVotes(results)

      // Update URL to make searches shareable
      const params = new URLSearchParams()
      if (newFilters.searchTerm) params.set('search', newFilters.searchTerm)
      if (newFilters.outcome) params.set('outcome', newFilters.outcome)
      if (newFilters.members && newFilters.members.length > 0) {
        params.set('members', newFilters.members.join(','))
      }

      const url = params.toString() ? `/votes?${params.toString()}` : '/votes'
      router.push(url, { scroll: false })
    } catch (error) {
      console.error('Search error:', error)
      // Could add toast notification here
    } finally {
      setLoading(false)
    }
  }

  const handleExport = async (format: 'csv' | 'pdf') => {
    try {
      // Placeholder for export functionality (will be implemented in Phase 3)
      console.log(`Exporting ${votes.length} votes as ${format}`)

      // This will call the API route created in Phase 3
      // const response = await fetch('/api/export', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ format, data: votes, type: 'votes' })
      // })

      alert(`Export as ${format.toUpperCase()} will be available in Phase 3!`)
    } catch (error) {
      console.error('Export error:', error)
    }
  }

  if (initialLoading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow p-6 animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="space-y-4">
            <div className="h-10 bg-gray-200 rounded"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-20 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Villainous Vote Database
        </h1>
        <p className="mt-3 text-xl text-gray-500">
          Search through {allVotes.length.toLocaleString()} evil schemes and council plots
        </p>
      </div>

      <VoteSearchForm
        members={members}
        onSearch={handleSearch}
        onExport={handleExport}
        loading={loading}
      />

      <SearchResults
        votes={votes}
        loading={loading}
        filters={filters}
      />
    </div>
  )
}
```

**Deliverables:**
- ✅ Complete vote search page with URL state management
- ✅ Integration of search form and results components
- ✅ Shareable search URLs with query parameters
- ✅ Export functionality placeholders for Phase 3

**Acceptance Criteria:**
- Search page loads with all 5,916 votes displayed
- URL parameters work for shareable search links
- All filtering and sorting functionality works correctly
- Page is responsive and accessible

**🛑 Stopping Point 2C:** Complete vote search interface with advanced filtering

---

### **Phase 2D: Meeting Browser Implementation**
**⏱️ Duration: Days 10-11 | 🔥 Complexity: Medium | 🎯 Priority: Medium**

#### **Task 2D.1: Meeting List Component**
**Estimated Time:** 3-4 hours

**Actions:**
- Create meeting browser with chronological listing
- Display meeting metadata and vote counts
- Add pagination and filtering options
- Include links to individual meeting detail pages

**Implementation:**
```typescript
// components/meetings/MeetingList.tsx
import { Meeting } from '@/lib/types'
import Link from 'next/link'
import { CalendarIcon, ClockIcon, DocumentTextIcon, VideoCameraIcon } from '@heroicons/react/24/outline'

interface MeetingListProps {
  meetings: Meeting[]
}

function MeetingCard({ meeting }: { meeting: Meeting }) {
  const typeStyles = {
    regular: 'bg-blue-50 text-blue-700 border-blue-200',
    special: 'bg-purple-50 text-purple-700 border-purple-200',
    emergency: 'bg-red-50 text-red-700 border-red-200',
    study_session: 'bg-green-50 text-green-700 border-green-200'
  }

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
  }

  return (
    <Link
      href={`/meetings/${meeting.id}`}
      className="block bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md hover:border-gray-300 transition-all"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-lg font-medium text-gray-900">
              {new Date(meeting.date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </h3>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
              typeStyles[meeting.type]
            }`}>
              {meeting.type.replace('_', ' ')}
            </span>
          </div>

          {meeting.summary && (
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {meeting.summary}
            </p>
          )}

          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center">
              <CalendarIcon className="w-4 h-4 mr-1" />
              {meeting.totalVotes} votes
            </div>
            <div className="flex items-center">
              <ClockIcon className="w-4 h-4 mr-1" />
              {formatDuration(meeting.duration)}
            </div>
          </div>
        </div>

        <div className="flex flex-col space-y-2 ml-4">
          {meeting.agendaUrl && (
            <div className="flex items-center text-blue-600 hover:text-blue-500">
              <DocumentTextIcon className="w-4 h-4 mr-1" />
              <span className="text-xs">Agenda</span>
            </div>
          )}
          {meeting.minutesUrl && (
            <div className="flex items-center text-green-600 hover:text-green-500">
              <DocumentTextIcon className="w-4 h-4 mr-1" />
              <span className="text-xs">Minutes</span>
            </div>
          )}
          {meeting.videoUrl && (
            <div className="flex items-center text-purple-600 hover:text-purple-500">
              <VideoCameraIcon className="w-4 h-4 mr-1" />
              <span className="text-xs">Video</span>
            </div>
          )}
        </div>
      </div>

      <div className="text-xs text-gray-400">
        Meeting ID: {meeting.id}
      </div>
    </Link>
  )
}

export function MeetingList({ meetings }: MeetingListProps) {
  return (
    <div className="space-y-4">
      {meetings.map((meeting) => (
        <MeetingCard key={meeting.id} meeting={meeting} />
      ))}
    </div>
  )
}
```

#### **Task 2D.2: Meeting Statistics Component**
**Estimated Time:** 2-3 hours

**Actions:**
- Create meeting statistics overview
- Display meeting type breakdown
- Show annual meeting counts and trends
- Add villain-themed statistics

**Implementation:**
```typescript
// components/meetings/MeetingStats.tsx
import { Meeting } from '@/lib/types'
import { CalendarIcon, ClockIcon, ChartBarIcon } from '@heroicons/react/24/outline'

interface MeetingStatsProps {
  meetings: Meeting[]
}

export function MeetingStats({ meetings }: MeetingStatsProps) {
  const currentYear = new Date().getFullYear()
  const thisYearMeetings = meetings.filter(m => new Date(m.date).getFullYear() === currentYear)

  const typeBreakdown = meetings.reduce((acc, meeting) => {
    acc[meeting.type] = (acc[meeting.type] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const totalVotes = meetings.reduce((sum, meeting) => sum + meeting.totalVotes, 0)
  const totalDuration = meetings.reduce((sum, meeting) => sum + meeting.duration, 0)
  const avgDuration = totalDuration / meetings.length

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200 mb-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-6">
        Villainous Council Meeting Statistics
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-3">
            <CalendarIcon className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{meetings.length}</div>
          <div className="text-sm text-gray-500">Total Meetings</div>
          <div className="text-xs text-blue-600 mt-1">
            {thisYearMeetings.length} this year
          </div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mx-auto mb-3">
            <ChartBarIcon className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{totalVotes.toLocaleString()}</div>
          <div className="text-sm text-gray-500">Total Votes</div>
          <div className="text-xs text-green-600 mt-1">
            {(totalVotes / meetings.length).toFixed(1)} avg per meeting
          </div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-3">
            <ClockIcon className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{formatDuration(avgDuration)}</div>
          <div className="text-sm text-gray-500">Avg Duration</div>
          <div className="text-xs text-purple-600 mt-1">
            {formatDuration(totalDuration)} total scheming time
          </div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mx-auto mb-3">
            <CalendarIcon className="w-6 h-6 text-red-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {Math.max(...Object.values(typeBreakdown))}
          </div>
          <div className="text-sm text-gray-500">Peak Meeting Type</div>
          <div className="text-xs text-red-600 mt-1">
            {Object.entries(typeBreakdown).find(([_, count]) => count === Math.max(...Object.values(typeBreakdown)))?.[0].replace('_', ' ')}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Meeting Type Breakdown</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(typeBreakdown).map(([type, count]) => (
            <div key={type} className="text-center">
              <div className="text-lg font-semibold text-gray-900">{count}</div>
              <div className="text-xs text-gray-500 capitalize">
                {type.replace('_', ' ')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
```

#### **Task 2D.3: Complete Meeting Browser Page**
**Estimated Time:** 2-3 hours

**Actions:**
- Integrate meeting components into main page
- Add pagination for large meeting lists
- Implement year-based filtering
- Include SEO metadata and accessibility

**Implementation:**
```typescript
// app/meetings/page.tsx - Complete meeting browser
'use client'

import { useState, useEffect } from 'react'
import { Metadata } from 'next'
import { getMeetings } from '@/lib/api'
import { Meeting } from '@/lib/types'
import { MeetingStats } from '@/components/meetings/MeetingStats'
import { MeetingList } from '@/components/meetings/MeetingList'

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState<Meeting[]>([])
  const [filteredMeetings, setFilteredMeetings] = useState<Meeting[]>([])
  const [selectedYear, setSelectedYear] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const itemsPerPage = 20

  useEffect(() => {
    const loadMeetings = async () => {
      try {
        const meetingsData = await getMeetings()
        const sortedMeetings = meetingsData.sort((a, b) =>
          new Date(b.date).getTime() - new Date(a.date).getTime()
        )
        setMeetings(sortedMeetings)
        setFilteredMeetings(sortedMeetings)
      } catch (error) {
        console.error('Error loading meetings:', error)
      } finally {
        setLoading(false)
      }
    }

    loadMeetings()
  }, [])

  useEffect(() => {
    if (selectedYear === 'all') {
      setFilteredMeetings(meetings)
    } else {
      const filtered = meetings.filter(meeting =>
        new Date(meeting.date).getFullYear().toString() === selectedYear
      )
      setFilteredMeetings(filtered)
    }
    setCurrentPage(1)
  }, [selectedYear, meetings])

  const years = Array.from(
    new Set(meetings.map(meeting => new Date(meeting.date).getFullYear()))
  ).sort((a, b) => b - a)

  const totalPages = Math.ceil(filteredMeetings.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedMeetings = filteredMeetings.slice(startIndex, startIndex + itemsPerPage)

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow p-6 animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-gray-200 rounded-lg mx-auto mb-3"></div>
                <div className="h-8 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Council Meeting Archives
        </h1>
        <p className="mt-3 text-xl text-gray-500">
          Browse {meetings.length} meetings of villainous scheming and plotting
        </p>
      </div>

      <MeetingStats meetings={meetings} />

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <label htmlFor="year-filter" className="text-sm font-medium text-gray-700">
            Filter by year:
          </label>
          <select
            id="year-filter"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Years ({meetings.length} meetings)</option>
            {years.map(year => {
              const yearCount = meetings.filter(m => new Date(m.date).getFullYear() === year).length
              return (
                <option key={year} value={year.toString()}>
                  {year} ({yearCount} meetings)
                </option>
              )
            })}
          </select>
        </div>

        <div className="text-sm text-gray-500">
          Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredMeetings.length)} of {filteredMeetings.length}
        </div>
      </div>

      <MeetingList meetings={paginatedMeetings} />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            Previous
          </button>

          <div className="flex items-center space-x-1">
            {[...Array(Math.min(5, totalPages))].map((_, i) => {
              const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    currentPage === pageNum
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              )
            })}
          </div>

          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}
```

**Deliverables:**
- ✅ Complete meeting browser with year filtering
- ✅ Meeting statistics and type breakdown
- ✅ Pagination for large meeting datasets
- ✅ Responsive design and accessibility features

**Acceptance Criteria:**
- All 598 meetings display correctly with proper sorting
- Year filtering works for all available years
- Pagination handles large datasets efficiently
- Meeting statistics calculate accurately

**🛑 Stopping Point 2D:** Complete meeting browser with statistics and filtering

---

## **Deliverables and Acceptance Criteria**

### **Phase 2 Final Deliverables**

1. **Complete Homepage Dashboard**
   - ✅ Dashboard statistics showing real data (5,916 votes, 598 meetings)
   - ✅ Council composition with 7 cartoon villain personas
   - ✅ Recent activity feed with vote outcomes
   - ✅ Quick search functionality with suggestions

2. **Individual Council Member Profiles**
   - ✅ 7 unique council member profile pages
   - ✅ Villain persona cards with evil plans and catchphrases
   - ✅ Member statistics and voting patterns
   - ✅ Comprehensive vote history with filtering

3. **Advanced Vote Search Interface**
   - ✅ Comprehensive search form with multiple filter types
   - ✅ Real-time search results with sorting and pagination
   - ✅ URL state management for shareable searches
   - ✅ Export functionality placeholders

4. **Meeting Browser System**
   - ✅ Chronological meeting listing with metadata
   - ✅ Meeting statistics and type breakdown
   - ✅ Year-based filtering and pagination
   - ✅ Links to individual meeting detail pages

### **Final Acceptance Criteria**

- [ ] All pages load with real data from the comprehensive fake dataset
- [ ] Navigation between all pages works smoothly
- [ ] Search and filtering functionality works across all interfaces
- [ ] Cartoon villain theme is consistently implemented
- [ ] All components are responsive and accessible
- [ ] Performance is acceptable for demonstration purposes (< 3s load times)
- [ ] Error handling provides user-friendly feedback
- [ ] SEO metadata is properly configured for all pages

## **Next Phase Preparation**

### **Phase 3 Dependencies Created**
- ✅ Complete UI framework for analytics dashboards
- ✅ Data loading functions ready for Chart.js integration
- ✅ Export functionality placeholders ready for implementation
- ✅ Performance baseline established for optimization

### **Recommended Phase 3 Starting Points**
1. **Analytics Dashboard**: Build on existing data functions for Chart.js visualizations
2. **Export Implementation**: Complete the export functionality in search interfaces
3. **Performance Optimization**: Add lazy loading and bundle optimization
4. **Advanced Features**: Implement member alignment analysis and trend charts

### **Technical Debt & Notes**
- Consider implementing proper error boundaries for chart components
- Add comprehensive loading skeletons for better perceived performance
- Optimize image loading for council member photos
- Consider implementing proper caching for large datasets

## **Completion Checklist**

### **Before Marking Phase 2 Complete**
- [ ] All 4 sub-phases (2A, 2B, 2C, 2D) completed successfully
- [ ] All deliverables tested with the comprehensive fake dataset
- [ ] User flows tested from homepage through all features
- [ ] Performance acceptable for demo purposes
- [ ] Cartoon villain theme consistent across all pages
- [ ] Code follows project guidelines and is well-documented
- [ ] **Update main [IMPLEMENTATION_PHASES.md](../../phase1/plan/IMPLEMENTATION_PHASES.md) to mark Phase 2 as ✅ COMPLETED**

### **Handoff to Phase 3**
- [ ] Phase 2 code committed and deployed for testing
- [ ] Phase 3 team briefed on existing component architecture
- [ ] Chart.js integration points identified and documented
- [ ] Export functionality requirements documented

---

**🎯 Success Metric:** Phase 2 is complete when stakeholders can navigate the entire website, search through all 5,916 votes, view all 7 cartoon villain council members with their evil personas, browse 598 meetings, and experience a fully functional civic transparency platform that demonstrates all planned features.

**📋 Next Step:** Proceed to [Phase 3 Detailed Plan](../phase3/plan/PHASE3_DETAILED_PLAN.md) for analytics, visualizations, and export functionality.