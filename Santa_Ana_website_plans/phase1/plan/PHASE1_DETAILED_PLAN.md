# Phase 1: Foundation & Core UI - Detailed Implementation Plan

## **Phase Overview**
**Reference:** [IMPLEMENTATION_PHASES.md](./IMPLEMENTATION_PHASES.md) - Phase 1: Foundation & Core UI
**Reference:** [VERCEL_WEBSITE_POC_ROADMAP.md](./VERCEL_WEBSITE_POC_ROADMAP.md) - Phase 1: Foundation & Core UI (Week 1)

Phase 1 establishes the foundational infrastructure for the Santa Ana CityVotes POC website, implementing Next.js 14 with App Router, core routing structure, and data integration layer using our comprehensive fake data system.

### **Key Goals**
- Set up production-ready Next.js 14 development environment
- Implement responsive navigation and core UI layout
- Integrate with the comprehensive fake data system (5,916 votes, 598 meetings, cartoon villain council members)
- Prepare foundation for all subsequent phases

### **Expected Duration:** 3 development days
### **Complexity:** Medium
### **Priority:** Critical (prerequisite for all other phases)

## **Dependencies**

### **Prerequisite Documents**
- ✅ [IMPLEMENTATION_PHASES.md](./IMPLEMENTATION_PHASES.md) - Main phase roadmap
- ✅ [VERCEL_WEBSITE_POC_ROADMAP.md](./VERCEL_WEBSITE_POC_ROADMAP.md) - Technical specifications
- ✅ [CLAUDE.md](/Users/michaelingram/Documents/GitHub/Santa_Ana_CityVotes_POC/CLAUDE.md) - Project guidelines and constraints

### **External Dependencies**
- Node.js 18+ development environment
- Vercel account for deployment testing
- Git repository with comprehensive fake data files already in place

### **Generated Data Assets** (Already Available)
- ✅ `/public/data/` directory with 10.5MB of realistic fake data
- ✅ 7 cartoon villain council member personas
- ✅ Comprehensive vote and meeting data spanning 2012-2024

## **Detailed Task Breakdown**

### **Phase 1A: Project Infrastructure**
**⏱️ Duration: Day 1 | 🔥 Complexity: Medium | 🎯 Priority: Critical**

#### **Task 1A.1: Next.js Project Initialization**
**Estimated Time:** 2-3 hours

**Actions:**
```bash
# Create Next.js 14 project with required configuration
npx create-next-app@latest santa-ana-votes --typescript --tailwind --app
cd santa-ana-votes

# Install required dependencies per roadmap
npm install @headlessui/react @heroicons/react chart.js react-chartjs-2

# Install development dependencies
npm install -D @types/node eslint prettier husky
```

**Deliverables:**
- ✅ Next.js 14 project with App Router enabled
- ✅ TypeScript configuration with strict mode
- ✅ Tailwind CSS properly configured
- ✅ All required dependencies installed

**Acceptance Criteria:**
- Development server runs without errors on `localhost:3000`
- TypeScript compilation passes
- Tailwind CSS classes render properly
- No dependency conflicts in package.json

#### **Task 1A.2: Initial Vercel Integration Setup**
**Estimated Time:** 1-2 hours

**Actions:**
```bash
# Install and configure Vercel CLI
npm install -g vercel
vercel login
vercel init
```

**Configuration Files:**
```json
// vercel.json - Initial configuration
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs"
}
```

**Deliverables:**
- ✅ Vercel CLI configured and authenticated
- ✅ Initial vercel.json configuration
- ✅ Test deployment capability verified

**Acceptance Criteria:**
- `vercel --prod` command works without errors
- Project deploys successfully to temporary Vercel URL
- Build process completes in under 3 minutes

#### **Task 1A.3: Development Environment Configuration**
**Estimated Time:** 1 hour

**Actions:**
- Configure ESLint with recommended rules
- Set up Prettier for code formatting
- Configure TypeScript strict mode
- Set up basic Git hooks with Husky

**Configuration Files:**
```typescript
// next.config.js - Initial setup per roadmap
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['via.placeholder.com'], // For cartoon villain placeholder images
  },
}

module.exports = nextConfig
```

**Deliverables:**
- ✅ ESLint configuration with Next.js rules
- ✅ Prettier configuration for consistent formatting
- ✅ TypeScript strict mode enabled
- ✅ Basic pre-commit hooks configured

**Acceptance Criteria:**
- `npm run lint` passes without errors
- Code formatting is consistent across the project
- Type checking is strict and catches potential issues
- Git hooks prevent commits with linting errors

**🛑 Stopping Point 1A:** Complete infrastructure setup with successful deployment test

---

### **Phase 1B: Core Layout & Routing**
**⏱️ Duration: Day 2 | 🔥 Complexity: Medium | 🎯 Priority: Critical**

#### **Task 1B.1: Root Layout Implementation**
**Estimated Time:** 2-3 hours

**Actions:**
- Implement root layout component per roadmap specifications
- Set up global CSS with Tailwind base styles
- Configure metadata for SEO foundation

**Implementation:**
```typescript
// app/layout.tsx - Implementation per roadmap
import type { Metadata } from 'next'
import './globals.css'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Santa Ana Votes - Cartoon Villain City Council Transparency',
  description: 'Track Santa Ana City Council voting records featuring cartoon villain council members for civic transparency demonstration.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen flex flex-col">
        <Navigation />
        <main className="container mx-auto px-4 py-8 flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
```

**Deliverables:**
- ✅ Root layout component with proper HTML structure
- ✅ Global CSS configuration with Tailwind
- ✅ Basic SEO metadata implementation
- ✅ Responsive container structure

**Acceptance Criteria:**
- Layout renders consistently across all pages
- Responsive design works on mobile, tablet, and desktop
- SEO metadata appears correctly in page source
- Global styles apply consistently

#### **Task 1B.2: Navigation Component**
**Estimated Time:** 2-3 hours

**Actions:**
- Implement responsive navigation component
- Use Santa Ana blue theming per roadmap (bg-blue-900)
- Add mobile menu functionality
- Integrate with Next.js Link component for routing

**Implementation:**
```typescript
// components/layout/Navigation.tsx - Enhanced responsive implementation
'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navigation = [
    { name: 'Dashboard', href: '/' },
    { name: 'Council', href: '/council' },
    { name: 'Votes', href: '/votes' },
    { name: 'Meetings', href: '/meetings' },
    { name: 'Analytics', href: '/analytics' },
  ]

  return (
    <nav className="bg-blue-900 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold hover:text-blue-200 transition-colors">
            Santa Ana Votes
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="hover:text-blue-200 transition-colors duration-200 px-3 py-2 rounded-md"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-blue-800 transition-colors"
          >
            {mobileMenuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block px-3 py-2 hover:bg-blue-800 transition-colors duration-200 rounded-md"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
```

**Deliverables:**
- ✅ Responsive navigation component with mobile menu
- ✅ Santa Ana blue theming (bg-blue-900)
- ✅ All main routes accessible
- ✅ Smooth hover transitions and accessibility features

**Acceptance Criteria:**
- Navigation works on all screen sizes
- Mobile menu opens/closes properly
- All navigation links are functional
- Color scheme matches Santa Ana branding
- Accessibility features (focus states, ARIA labels) work properly

#### **Task 1B.3: Basic Page Structure & Routing**
**Estimated Time:** 2-3 hours

**Actions:**
- Create basic page structure for all main routes
- Implement temporary placeholder pages
- Set up proper routing with Next.js App Router
- Add basic loading and error handling

**Page Structure:**
```typescript
// app/page.tsx - Homepage placeholder
export default function HomePage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">
        Santa Ana Votes Dashboard
      </h1>
      <p className="text-gray-600">
        Cartoon Villain City Council Transparency Platform - Coming Soon!
      </p>
    </div>
  )
}

// app/council/page.tsx - Council placeholder
export default function CouncilPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">
        Cartoon Villain Council Members
      </h1>
      <p className="text-gray-600">
        Meet our 7 dastardly council members...
      </p>
    </div>
  )
}

// Similar placeholders for /votes, /meetings, /analytics
```

**Deliverables:**
- ✅ Placeholder pages for all main routes
- ✅ Proper Next.js App Router configuration
- ✅ Basic error and loading state handling
- ✅ Consistent page layout structure

**Acceptance Criteria:**
- All main navigation links lead to functional pages
- Page transitions work smoothly
- Error boundaries catch and display errors gracefully
- Loading states appear during navigation

**🛑 Stopping Point 1B:** Complete navigation and routing with all pages accessible

---

### **Phase 1C: Data Integration Layer**
**⏱️ Duration: Day 3 | 🔥 Complexity: Medium | 🎯 Priority: Critical**

#### **Task 1C.1: TypeScript Interface Definitions**
**Estimated Time:** 2-3 hours

**Actions:**
- Define comprehensive TypeScript interfaces for all data types
- Match interfaces to existing fake data structure
- Include cartoon villain enhancements
- Set up shared types for consistent data handling

**Implementation:**
```typescript
// lib/types.ts - Comprehensive type definitions
export interface CouncilMember {
  id: string
  name: string
  role: 'Mayor' | 'Mayor Pro Tem' | 'Council Member'
  district?: number
  termStart: string
  termEnd: string
  active: boolean
  photoUrl: string
  contactInfo: ContactInfo
  villainPersona?: VillainPersona // Enhanced for cartoon villain theme
}

export interface VillainPersona {
  villainName: string
  evilPlan: string
  catchphrase: string
  alignment: 'Chaotic Evil' | 'Lawful Evil' | 'Neutral Evil'
  powerLevel: number
  backstory: string
}

export interface Vote {
  id: string
  meetingId: string
  agendaItemNumber: string
  title: string
  description: string
  outcome: 'Pass' | 'Fail' | 'Tie' | 'Continued'
  tallyAyes: number
  tallyNoes: number
  tallyAbstain: number
  tallyAbsent: number
  memberVotes: Record<string, MemberVote>
  date: string
  motionText?: string
  mover?: string
  seconder?: string
  qualityScore: number
}

export interface MemberVote {
  position: 'Aye' | 'No' | 'Abstain' | 'Absent' | 'Recused'
  memberId: string
  memberName: string
  recusalReason?: string
}

export interface Meeting {
  id: string
  date: string
  type: 'regular' | 'special' | 'emergency' | 'study_session'
  agendaUrl?: string
  minutesUrl?: string
  videoUrl?: string
  totalVotes: number
  duration: number
  summary?: string
}

export interface VoteFilters {
  dateRange?: {
    start: Date
    end: Date
  }
  members?: string[]
  outcome?: Vote['outcome']
  searchTerm?: string
}

export interface DashboardStats {
  totalVotes: number
  totalMeetings: number
  totalMembers: number
  dataAccuracy: number
  lastUpdated: string
}
```

**Deliverables:**
- ✅ Complete TypeScript interfaces for all data types
- ✅ Enhanced types for cartoon villain personas
- ✅ Filter and search parameter types
- ✅ Consistent naming conventions throughout

**Acceptance Criteria:**
- All interfaces match the existing fake data structure
- TypeScript compilation passes with strict mode
- Types are comprehensive and well-documented
- Cartoon villain enhancements are properly typed

#### **Task 1C.2: API Abstraction Layer**
**Estimated Time:** 3-4 hours

**Actions:**
- Create API client functions for data retrieval
- Implement client-side filtering and search
- Add error handling and loading states
- Prepare for easy migration to real backend APIs

**Implementation:**
```typescript
// lib/api.ts - API abstraction with fake data integration
export async function getCouncilMembers(): Promise<CouncilMember[]> {
  try {
    // In POC: load from static JSON (utilizing our generated data)
    const response = await fetch('/data/council-members.json')

    if (!response.ok) {
      throw new Error(`Failed to fetch council members: ${response.status}`)
    }

    return response.json()

    // Future production: will call backend API
    // const response = await fetch(`${process.env.API_BASE_URL}/council-members`)
    // return response.json()
  } catch (error) {
    console.error('Error fetching council members:', error)
    throw new Error('Unable to load council member data')
  }
}

export async function getVotes(filters?: VoteFilters): Promise<Vote[]> {
  try {
    // In POC: load and filter our comprehensive 5,916 vote dataset
    const response = await fetch('/data/votes.json')

    if (!response.ok) {
      throw new Error(`Failed to fetch votes: ${response.status}`)
    }

    const votes: Vote[] = await response.json()

    if (!filters) return votes

    return votes.filter(vote => {
      // Date range filtering
      if (filters.dateRange) {
        const voteDate = new Date(vote.date)
        if (voteDate < filters.dateRange.start || voteDate > filters.dateRange.end) {
          return false
        }
      }

      // Member filtering
      if (filters.members && filters.members.length > 0) {
        const hasMatchingMember = filters.members.some(memberId =>
          Object.values(vote.memberVotes).some(mv => mv.memberId === memberId)
        )
        if (!hasMatchingMember) return false
      }

      // Outcome filtering
      if (filters.outcome && vote.outcome !== filters.outcome) {
        return false
      }

      // Search term filtering
      if (filters.searchTerm) {
        const searchLower = filters.searchTerm.toLowerCase()
        const matchesTitle = vote.title.toLowerCase().includes(searchLower)
        const matchesDescription = vote.description.toLowerCase().includes(searchLower)
        if (!matchesTitle && !matchesDescription) return false
      }

      return true
    })
  } catch (error) {
    console.error('Error fetching votes:', error)
    throw new Error('Unable to load voting data')
  }
}

export async function getMeetings(): Promise<Meeting[]> {
  try {
    // Load our comprehensive 598 meeting dataset
    const response = await fetch('/data/meetings.json')

    if (!response.ok) {
      throw new Error(`Failed to fetch meetings: ${response.status}`)
    }

    return response.json()
  } catch (error) {
    console.error('Error fetching meetings:', error)
    throw new Error('Unable to load meeting data')
  }
}

export async function getDashboardStats(): Promise<DashboardStats> {
  try {
    const [votes, meetings, members] = await Promise.all([
      getVotes(),
      getMeetings(),
      getCouncilMembers()
    ])

    return {
      totalVotes: votes.length,
      totalMeetings: meetings.length,
      totalMembers: members.length,
      dataAccuracy: 92, // Realistic fake metric
      lastUpdated: new Date().toISOString()
    }
  } catch (error) {
    console.error('Error calculating dashboard stats:', error)
    throw new Error('Unable to calculate statistics')
  }
}

// Utility functions for enhanced villain data
export function getVillainByMemberId(memberId: string, members: CouncilMember[]): VillainPersona | null {
  const member = members.find(m => m.id === memberId)
  return member?.villainPersona || null
}

export async function getRecentVotes(limit: number = 10): Promise<Vote[]> {
  const votes = await getVotes()
  return votes
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit)
}
```

**Deliverables:**
- ✅ Complete API client functions for all data types
- ✅ Client-side filtering and search capabilities
- ✅ Error handling and loading states
- ✅ Utility functions for cartoon villain enhancements

**Acceptance Criteria:**
- All API functions work with the existing fake data files
- Filtering and search return accurate results
- Error handling provides meaningful user feedback
- Code is ready for easy migration to real backend APIs

#### **Task 1C.3: Data Validation & Testing**
**Estimated Time:** 1-2 hours

**Actions:**
- Verify all API functions work with existing fake data
- Test filtering and search functionality
- Validate TypeScript interfaces against actual data
- Ensure cartoon villain enhancements work properly

**Testing Checklist:**
- ✅ Council members load correctly (all 7 cartoon villains)
- ✅ Votes load correctly (5,916 total votes)
- ✅ Meetings load correctly (598 meetings)
- ✅ Filtering works for date ranges, members, outcomes
- ✅ Search functionality works across titles and descriptions
- ✅ Dashboard statistics calculate correctly
- ✅ Error handling triggers for invalid requests
- ✅ Villain persona data integrates properly

**Deliverables:**
- ✅ All data integration functions tested and working
- ✅ Comprehensive error handling implemented
- ✅ Performance acceptable for large datasets
- ✅ Ready for Phase 2 component integration

**Acceptance Criteria:**
- All 5,916 votes load and filter within 2 seconds
- Search returns results in under 500ms
- Error states display user-friendly messages
- Data structure is consistent and properly typed

**🛑 Stopping Point 1C:** Complete data integration layer with full functionality tested

---

## **Deliverables and Acceptance Criteria**

### **Phase 1 Final Deliverables**
1. **Production-Ready Infrastructure**
   - ✅ Next.js 14 project with App Router
   - ✅ TypeScript strict mode configuration
   - ✅ Tailwind CSS styling system
   - ✅ Vercel deployment capability

2. **Complete Navigation & Layout**
   - ✅ Responsive navigation with mobile menu
   - ✅ Santa Ana blue theming (bg-blue-900)
   - ✅ Root layout with proper HTML structure
   - ✅ All main routes accessible

3. **Comprehensive Data Integration**
   - ✅ TypeScript interfaces for all data types
   - ✅ API abstraction layer ready for backend migration
   - ✅ Client-side filtering and search functionality
   - ✅ Integration with 10.5MB fake dataset (5,916 votes, 598 meetings, 7 cartoon villains)

4. **Enhanced Features**
   - ✅ Cartoon villain persona integration
   - ✅ Comprehensive error handling
   - ✅ Loading states and user feedback
   - ✅ Mobile-responsive design

### **Final Acceptance Criteria**
- [ ] Development server runs without errors
- [ ] All navigation links work across desktop and mobile
- [ ] TypeScript compilation passes with no errors
- [ ] All API functions load data successfully
- [ ] Filtering and search work with large datasets
- [ ] Test deployment to Vercel succeeds
- [ ] Code quality passes ESLint/Prettier checks
- [ ] Performance is acceptable for POC demonstration

## **Next Phase Preparation**

### **Phase 2 Dependencies Created**
- ✅ Complete routing structure for all Phase 2 pages
- ✅ Data loading functions ready for dashboard components
- ✅ TypeScript interfaces available for all components
- ✅ Styling system ready for complex UI components

### **Recommended Phase 2 Starting Points**
1. **Dashboard Implementation**: Use `getDashboardStats()` and `getRecentVotes()`
2. **Council Pages**: Use `getCouncilMembers()` with villain persona data
3. **Vote Search**: Build on existing `getVotes()` filtering
4. **Meeting Browser**: Use `getMeetings()` function

### **Technical Debt & Notes**
- Consider implementing proper loading skeletons in Phase 2
- Chart.js integration will need lazy loading for performance
- Mobile menu could use animation transitions
- Add comprehensive test suite in later phases

## **Completion Checklist**

### **Before Marking Phase 1 Complete**
- [ ] All 3 sub-phases (1A, 1B, 1C) completed successfully
- [ ] All deliverables tested and working
- [ ] Code reviewed and following project guidelines
- [ ] Performance benchmarks met (< 2s load time)
- [ ] Documentation updated with any architecture decisions
- [ ] **Update main [IMPLEMENTATION_PHASES.md](./IMPLEMENTATION_PHASES.md) to mark Phase 1 as ✅ COMPLETED**

### **Handoff to Phase 2**
- [ ] Phase 1 code committed and deployed
- [ ] Phase 2 team briefed on data layer APIs
- [ ] Any architectural decisions documented
- [ ] Performance baseline established for comparison

---

**🎯 Success Metric:** Phase 1 is complete when a stakeholder can navigate the entire website structure, see placeholder content on all pages, and understand the cartoon villain council theme, with all data loading successfully from the comprehensive fake dataset.

**📋 Next Step:** Proceed to [Phase 2 Detailed Plan](../phase2/plan/PHASE2_DETAILED_PLAN.md) for dashboard and individual page implementation.