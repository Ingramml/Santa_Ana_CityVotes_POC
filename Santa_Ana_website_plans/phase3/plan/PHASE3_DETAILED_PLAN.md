# Phase 3: Analytics & Visualizations - Detailed Implementation Plan

## **Phase Overview**
**Reference:** [IMPLEMENTATION_PHASES.md](../../phase1/plan/IMPLEMENTATION_PHASES.md) - Phase 3: Analytics & Visualizations
**Reference:** [VERCEL_WEBSITE_POC_ROADMAP.md](../../phase1/plan/VERCEL_WEBSITE_POC_ROADMAP.md) - Phase 3: Analytics & Visualizations (Week 3)

Phase 3 transforms the Santa Ana CityVotes POC from a functional civic transparency platform into an advanced analytics dashboard with interactive visualizations, comprehensive export functionality, and performance optimizations. This phase leverages Chart.js to create compelling data visualizations that showcase voting patterns, member alignments, and trends across the comprehensive fake dataset.

### **Key Goals**
- Implement interactive analytics dashboard with Chart.js visualizations
- Create member alignment heatmaps and voting trend analysis
- Complete CSV/PDF export functionality via serverless functions
- Add advanced filtering and data exploration capabilities
- Enhance cartoon villain theme with analytical insights

### **Expected Duration:** 5 development days
### **Complexity:** High
### **Priority:** Medium (enhances core functionality)

## **Dependencies**

### **Phase 2 Prerequisites**
- ✅ **Phase 2A**: Complete homepage dashboard with data integration
- ✅ **Phase 2B**: Council member profiles with voting history
- ✅ **Phase 2C**: Vote search interface with filtering capabilities
- ✅ **Phase 2D**: Meeting browser with comprehensive data access

### **Required Phase 2 Assets**
- ✅ All data loading functions (`lib/api.ts`) working with large datasets
- ✅ Complete UI component library for consistent styling
- ✅ Responsive layout system and navigation
- ✅ Export functionality placeholders ready for implementation

### **Reference Documents**
- ✅ [IMPLEMENTATION_PHASES.md](../../phase1/plan/IMPLEMENTATION_PHASES.md) - Cross-phase dependencies
- ✅ [VERCEL_WEBSITE_POC_ROADMAP.md](../../phase1/plan/VERCEL_WEBSITE_POC_ROADMAP.md) - Chart.js integration specifications
- ✅ [CLAUDE.md](/Users/michaelingram/Documents/GitHub/Santa_Ana_CityVotes_POC/CLAUDE.md) - Performance and demonstration guidelines

### **Technical Dependencies**
- Chart.js 4+ and React Chart.js 2 (installed in Phase 1A)
- Comprehensive fake dataset (5,916 votes, 598 meetings, 7 cartoon villains)
- Next.js serverless functions for export functionality

## **Detailed Task Breakdown**

### **Phase 3A: Interactive Analytics Dashboard**
**⏱️ Duration: Days 12-14 | 🔥 Complexity: High | 🎯 Priority: Medium**

#### **Task 3A.1: Chart.js Foundation Setup**
**Estimated Time:** 2-3 hours

**Actions:**
- Configure Chart.js with Next.js and SSR considerations
- Create reusable chart wrapper components
- Set up chart theming to match Santa Ana branding
- Implement loading states and error handling for charts

**Implementation:**
```typescript
// lib/chartConfig.ts - Chart.js foundation setup
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ChartOptions
} from 'chart.js'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

// Santa Ana themed color palette
export const CHART_COLORS = {
  primary: '#1e3a8a', // Santa Ana blue
  secondary: '#7c3aed', // Villain purple
  success: '#059669',
  warning: '#d97706',
  danger: '#dc2626',
  info: '#0284c7',
  light: '#f3f4f6',
  dark: '#374151'
}

export const VILLAIN_COLORS = [
  '#8b5cf6', // Purple for main villains
  '#ef4444', // Red for aggressive villains
  '#f59e0b', // Orange for scheming villains
  '#10b981', // Green for environmental villains
  '#3b82f6', // Blue for technological villains
  '#f97316', // Orange for chaos villains
  '#84cc16'  // Lime for nature villains
]

// Base chart options with Santa Ana theming
export const BASE_CHART_OPTIONS: Partial<ChartOptions> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top' as const,
      labels: {
        font: {
          family: 'Inter, system-ui, sans-serif',
          size: 12
        },
        padding: 20,
        usePointStyle: true
      }
    },
    tooltip: {
      backgroundColor: 'rgba(17, 24, 39, 0.95)',
      titleColor: '#f9fafb',
      bodyColor: '#f9fafb',
      borderColor: '#6b7280',
      borderWidth: 1,
      cornerRadius: 8,
      titleFont: {
        family: 'Inter, system-ui, sans-serif',
        size: 14,
        weight: '600'
      },
      bodyFont: {
        family: 'Inter, system-ui, sans-serif',
        size: 12
      }
    }
  },
  scales: {
    x: {
      grid: {
        color: '#f3f4f6',
        borderColor: '#e5e7eb'
      },
      ticks: {
        font: {
          family: 'Inter, system-ui, sans-serif',
          size: 11
        },
        color: '#6b7280'
      }
    },
    y: {
      grid: {
        color: '#f3f4f6',
        borderColor: '#e5e7eb'
      },
      ticks: {
        font: {
          family: 'Inter, system-ui, sans-serif',
          size: 11
        },
        color: '#6b7280'
      }
    }
  }
}

// Chart wrapper component for consistent error handling
export function ChartWrapper({
  children,
  title,
  loading = false,
  error = null
}: {
  children: React.ReactNode
  title?: string
  loading?: boolean
  error?: string | null
}) {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        {title && <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>}
        <div className="h-64 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin h-8 w-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-2"></div>
            <p className="text-sm text-gray-500">Loading villainous data...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        {title && <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>}
        <div className="h-64 flex items-center justify-center">
          <div className="text-center text-red-600">
            <p className="font-medium">Failed to load chart</p>
            <p className="text-sm text-gray-500 mt-1">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
      {title && <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>}
      <div className="h-64 relative">
        {children}
      </div>
    </div>
  )
}
```

**Deliverables:**
- ✅ Chart.js properly configured for Next.js SSR
- ✅ Santa Ana themed color palette and styling
- ✅ Reusable chart wrapper with error handling
- ✅ Consistent loading states for all charts

**Acceptance Criteria:**
- Chart.js renders without hydration errors
- Charts match Santa Ana blue branding
- Loading states appear smoothly during data fetching
- Error handling displays user-friendly messages

#### **Task 3A.2: Member Alignment Heatmap**
**Estimated Time:** 4-5 hours

**Actions:**
- Calculate voting alignment matrix between council members
- Create interactive heatmap visualization
- Add villain persona enhancements to alignment display
- Implement hover interactions and detailed tooltips

**Implementation:**
```typescript
// components/analytics/AlignmentHeatmap.tsx
'use client'

import { useEffect, useState } from 'react'
import { Chart as ChartJS, MatrixElement, MatrixController } from 'chart.js'
import { Chart } from 'react-chartjs-2'
import { CouncilMember, Vote } from '@/lib/types'
import { CHART_COLORS, BASE_CHART_OPTIONS, ChartWrapper } from '@/lib/chartConfig'

// Register matrix chart type
ChartJS.register(MatrixController, MatrixElement)

interface AlignmentData {
  memberIds: string[]
  memberNames: string[]
  matrix: { x: number; y: number; v: number }[]
}

interface AlignmentHeatmapProps {
  members: CouncilMember[]
  votes: Vote[]
}

function calculateAlignmentMatrix(members: CouncilMember[], votes: Vote[]): AlignmentData {
  const memberIds = members.map(m => m.id)
  const memberNames = members.map(m => {
    const villain = m.villainPersona
    return villain ? `${m.name}\n"${villain.villainName}"` : m.name
  })

  const matrix: { x: number; y: number; v: number }[] = []

  memberIds.forEach((member1, i) => {
    memberIds.forEach((member2, j) => {
      if (i === j) {
        // Self-alignment is always 100%
        matrix.push({ x: j, y: i, v: 100 })
        return
      }

      // Calculate agreement rate between two members
      const bothVoted = votes.filter(vote =>
        vote.memberVotes[member1] &&
        vote.memberVotes[member2] &&
        vote.memberVotes[member1].position !== 'Absent' &&
        vote.memberVotes[member2].position !== 'Absent' &&
        vote.memberVotes[member1].position !== 'Recused' &&
        vote.memberVotes[member2].position !== 'Recused'
      )

      const agreements = bothVoted.filter(vote =>
        vote.memberVotes[member1].position === vote.memberVotes[member2].position
      )

      const agreementRate = bothVoted.length > 0
        ? (agreements.length / bothVoted.length) * 100
        : 0

      matrix.push({ x: j, y: i, v: Math.round(agreementRate) })
    })
  })

  return { memberIds, memberNames, matrix }
}

export function AlignmentHeatmap({ members, votes }: AlignmentHeatmapProps) {
  const [alignmentData, setAlignmentData] = useState<AlignmentData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      setLoading(true)
      const data = calculateAlignmentMatrix(members, votes)
      setAlignmentData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to calculate alignment data')
    } finally {
      setLoading(false)
    }
  }, [members, votes])

  if (!alignmentData) {
    return (
      <ChartWrapper
        title="Cartoon Villain Council Voting Alignment"
        loading={loading}
        error={error}
      />
    )
  }

  const chartData = {
    datasets: [{
      label: 'Agreement Rate (%)',
      data: alignmentData.matrix,
      backgroundColor: (context: any) => {
        const value = context.parsed.v
        const opacity = value / 100
        return `rgba(124, 58, 237, ${opacity})` // Villain purple with variable opacity
      },
      borderColor: '#8b5cf6',
      borderWidth: 1,
      width: ({chart}: any) => (chart.chartArea || {}).width / alignmentData.memberNames.length - 1,
      height: ({chart}: any) => (chart.chartArea || {}).height / alignmentData.memberNames.length - 1,
    }]
  }

  const options = {
    ...BASE_CHART_OPTIONS,
    plugins: {
      ...BASE_CHART_OPTIONS.plugins,
      title: {
        display: false // We use the wrapper title instead
      },
      tooltip: {
        ...BASE_CHART_OPTIONS.plugins?.tooltip,
        callbacks: {
          title: () => '',
          beforeBody: (context: any) => {
            const point = context[0]
            const member1 = alignmentData.memberNames[point.parsed.y]
            const member2 = alignmentData.memberNames[point.parsed.x]
            return [`${member1.split('\n')[0]} vs ${member2.split('\n')[0]}`]
          },
          label: (context: any) => {
            const agreement = context.parsed.v
            let description = `${agreement}% voting agreement`

            if (agreement >= 90) description += ' (Evil Alliance!)'
            else if (agreement >= 70) description += ' (Strong Partnership)'
            else if (agreement >= 50) description += ' (Occasional Cooperation)'
            else if (agreement >= 30) description += ' (Frequent Disagreement)'
            else description += ' (Arch Nemeses!)'

            return description
          }
        }
      },
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        type: 'linear',
        position: 'bottom',
        min: -0.5,
        max: alignmentData.memberNames.length - 0.5,
        ticks: {
          stepSize: 1,
          callback: function(value: any) {
            const index = Math.round(value)
            if (index >= 0 && index < alignmentData.memberNames.length) {
              return alignmentData.memberNames[index].split('\n')[0] // Show only real name on axis
            }
            return ''
          }
        }
      },
      y: {
        type: 'linear',
        min: -0.5,
        max: alignmentData.memberNames.length - 0.5,
        ticks: {
          stepSize: 1,
          callback: function(value: any) {
            const index = Math.round(value)
            if (index >= 0 && index < alignmentData.memberNames.length) {
              return alignmentData.memberNames[index].split('\n')[0] // Show only real name on axis
            }
            return ''
          }
        }
      }
    }
  }

  return (
    <div className="space-y-4">
      <ChartWrapper title="Cartoon Villain Council Voting Alignment">
        <Chart type="scatter" data={chartData} options={options} />
      </ChartWrapper>

      {/* Alignment insights */}
      <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
        <h4 className="text-sm font-semibold text-purple-900 mb-2">
          Villainous Alliance Intelligence
        </h4>
        <div className="text-sm text-purple-700 space-y-1">
          <p>• <strong>Dark Purple</strong>: High agreement (90%+) - Evil alliance detected!</p>
          <p>• <strong>Medium Purple</strong>: Moderate agreement (50-90%) - Occasional cooperation</p>
          <p>• <strong>Light Purple</strong>: Low agreement (&lt;50%) - Frequent conflicts or arch nemeses</p>
          <p className="text-xs text-purple-600 mt-2">
            Hover over cells to see detailed alignment between specific villains
          </p>
        </div>
      </div>
    </div>
  )
}
```

**Deliverables:**
- ✅ Interactive alignment heatmap with hover details
- ✅ Villain-themed color coding and descriptions
- ✅ Agreement percentage calculations across all votes
- ✅ Responsive design with member name display

**Acceptance Criteria:**
- Heatmap accurately calculates alignment from vote data
- Hover interactions show detailed member comparisons
- Villain personas are clearly indicated in tooltips
- Chart renders responsively on all screen sizes

#### **Task 3A.3: Voting Trends Timeline**
**Estimated Time:** 4-5 hours

**Actions:**
- Create timeline charts showing voting patterns over time
- Display monthly/yearly vote counts and outcomes
- Add trend analysis with moving averages
- Include villain activity indicators

**Implementation:**
```typescript
// components/analytics/VotingTrendsChart.tsx
'use client'

import { useEffect, useState } from 'react'
import { Line } from 'react-chartjs-2'
import { Vote } from '@/lib/types'
import { CHART_COLORS, BASE_CHART_OPTIONS, ChartWrapper } from '@/lib/chartConfig'

interface TrendData {
  labels: string[]
  datasets: {
    label: string
    data: number[]
    borderColor: string
    backgroundColor: string
    tension: number
  }[]
}

interface VotingTrendsChartProps {
  votes: Vote[]
}

function calculateVotingTrends(votes: Vote[]): TrendData {
  // Group votes by month/year
  const votesByMonth = votes.reduce((acc, vote) => {
    const date = new Date(vote.date)
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`

    if (!acc[monthKey]) {
      acc[monthKey] = { total: 0, pass: 0, fail: 0, tie: 0, continued: 0 }
    }

    acc[monthKey].total++
    acc[monthKey][vote.outcome.toLowerCase() as keyof typeof acc[string]] =
      (acc[monthKey][vote.outcome.toLowerCase() as keyof typeof acc[string]] || 0) + 1

    return acc
  }, {} as Record<string, Record<string, number>>)

  // Sort months chronologically
  const sortedMonths = Object.keys(votesByMonth).sort()

  // Create labels with better formatting
  const labels = sortedMonths.map(month => {
    const [year, monthNum] = month.split('-')
    const date = new Date(parseInt(year), parseInt(monthNum) - 1)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
  })

  return {
    labels,
    datasets: [
      {
        label: 'Total Villainous Votes',
        data: sortedMonths.map(month => votesByMonth[month].total),
        borderColor: CHART_COLORS.primary,
        backgroundColor: `${CHART_COLORS.primary}20`,
        tension: 0.4
      },
      {
        label: 'Evil Plans Passed',
        data: sortedMonths.map(month => votesByMonth[month].pass || 0),
        borderColor: CHART_COLORS.success,
        backgroundColor: `${CHART_COLORS.success}20`,
        tension: 0.4
      },
      {
        label: 'Heroic Victories (Failed)',
        data: sortedMonths.map(month => votesByMonth[month].fail || 0),
        borderColor: CHART_COLORS.danger,
        backgroundColor: `${CHART_COLORS.danger}20`,
        tension: 0.4
      },
      {
        label: 'Ties & Continued Schemes',
        data: sortedMonths.map(month => (votesByMonth[month].tie || 0) + (votesByMonth[month].continued || 0)),
        borderColor: CHART_COLORS.warning,
        backgroundColor: `${CHART_COLORS.warning}20`,
        tension: 0.4
      }
    ]
  }
}

export function VotingTrendsChart({ votes }: VotingTrendsChartProps) {
  const [trendData, setTrendData] = useState<TrendData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      setLoading(true)
      const data = calculateVotingTrends(votes)
      setTrendData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to calculate trend data')
    } finally {
      setLoading(false)
    }
  }, [votes])

  if (!trendData) {
    return (
      <ChartWrapper
        title="Villainous Activity Trends Over Time"
        loading={loading}
        error={error}
      />
    )
  }

  const options = {
    ...BASE_CHART_OPTIONS,
    plugins: {
      ...BASE_CHART_OPTIONS.plugins,
      title: {
        display: false
      },
      tooltip: {
        ...BASE_CHART_OPTIONS.plugins?.tooltip,
        callbacks: {
          title: (context: any) => {
            return `${context[0].label} - Villainous Activity`
          },
          afterLabel: (context: any) => {
            const datasetIndex = context.datasetIndex
            const value = context.parsed.y

            if (datasetIndex === 0) return `Total evil schemes attempted this month`
            if (datasetIndex === 1) return `Successful villain plots!`
            if (datasetIndex === 2) return `Heroes managed to stop these schemes`
            return `Ongoing or postponed evil plans`
          }
        }
      }
    },
    scales: {
      ...BASE_CHART_OPTIONS.scales,
      y: {
        ...BASE_CHART_OPTIONS.scales?.y,
        beginAtZero: true,
        title: {
          display: true,
          text: 'Number of Votes',
          font: {
            family: 'Inter, system-ui, sans-serif',
            size: 12,
            weight: '600'
          }
        }
      },
      x: {
        ...BASE_CHART_OPTIONS.scales?.x,
        title: {
          display: true,
          text: 'Time Period',
          font: {
            family: 'Inter, system-ui, sans-serif',
            size: 12,
            weight: '600'
          }
        }
      }
    },
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    elements: {
      point: {
        radius: 4,
        hoverRadius: 8
      }
    }
  }

  // Calculate some insights
  const totalVotes = votes.length
  const passRate = (votes.filter(v => v.outcome === 'Pass').length / totalVotes * 100).toFixed(1)
  const mostActiveMonth = trendData.labels[
    trendData.datasets[0].data.indexOf(Math.max(...trendData.datasets[0].data))
  ]

  return (
    <div className="space-y-4">
      <ChartWrapper title="Villainous Activity Trends Over Time">
        <Line data={trendData} options={options} />
      </ChartWrapper>

      {/* Trend insights */}
      <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
        <h4 className="text-sm font-semibold text-blue-900 mb-2">
          Temporal Evil Analysis
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-blue-700">
              <strong>Total Schemes:</strong> {totalVotes.toLocaleString()} votes
            </p>
          </div>
          <div>
            <p className="text-blue-700">
              <strong>Success Rate:</strong> {passRate}% evil plans passed
            </p>
          </div>
          <div>
            <p className="text-blue-700">
              <strong>Peak Activity:</strong> {mostActiveMonth}
            </p>
          </div>
        </div>
        <p className="text-xs text-blue-600 mt-2">
          Track the ebb and flow of villainous activity across the years
        </p>
      </div>
    </div>
  )
}
```

**Deliverables:**
- ✅ Timeline chart showing voting activity over time
- ✅ Multi-line chart with outcome breakdowns
- ✅ Trend analysis with key insights
- ✅ Interactive tooltips with villain-themed descriptions

**Acceptance Criteria:**
- Chart accurately displays temporal voting patterns
- Multiple data series show different outcome types
- Tooltips provide meaningful context for data points
- Performance is acceptable with large dataset (5,916 votes)

#### **Task 3A.4: Issue Category Breakdown**
**Estimated Time:** 3-4 hours

**Actions:**
- Create pie/doughnut charts for vote categorization
- Implement dynamic category detection from vote titles
- Add villain-themed category descriptions
- Include interactive category filtering

**Implementation:**
```typescript
// components/analytics/IssueCategoryChart.tsx
'use client'

import { useEffect, useState } from 'react'
import { Doughnut } from 'react-chartjs-2'
import { Vote } from '@/lib/types'
import { VILLAIN_COLORS, BASE_CHART_OPTIONS, ChartWrapper } from '@/lib/chartConfig'

interface CategoryData {
  labels: string[]
  data: number[]
  backgroundColor: string[]
  villainDescriptions: string[]
}

interface IssueCategoryChartProps {
  votes: Vote[]
  onCategorySelect?: (category: string) => void
}

function categorizeVotes(votes: Vote[]): CategoryData {
  const categoryKeywords = {
    'Budget & Finance': {
      keywords: ['budget', 'finance', 'tax', 'revenue', 'expenditure', 'fiscal', 'funding'],
      villainDescription: 'Evil financial schemes and budget manipulation'
    },
    'Zoning & Development': {
      keywords: ['zoning', 'development', 'construction', 'building', 'permit', 'land use'],
      villainDescription: 'Villainous city planning and development plots'
    },
    'Public Safety': {
      keywords: ['police', 'fire', 'safety', 'emergency', 'security', 'crime'],
      villainDescription: 'Plans to control public safety infrastructure'
    },
    'Transportation': {
      keywords: ['traffic', 'road', 'street', 'parking', 'transit', 'transportation'],
      villainDescription: 'Traffic control and transportation domination'
    },
    'Parks & Recreation': {
      keywords: ['park', 'recreation', 'playground', 'sports', 'facility', 'community center'],
      villainDescription: 'Recreational facility takeover schemes'
    },
    'Housing': {
      keywords: ['housing', 'residential', 'tenant', 'rent', 'affordable', 'homeless'],
      villainDescription: 'Housing market manipulation and control'
    },
    'Environment': {
      keywords: ['environment', 'green', 'sustainability', 'waste', 'water', 'energy'],
      villainDescription: 'Environmental control and resource domination'
    },
    'Business & Commerce': {
      keywords: ['business', 'commerce', 'license', 'permit', 'commercial', 'retail'],
      villainDescription: 'Commercial empire building and market control'
    },
    'Other Evil Schemes': {
      keywords: [],
      villainDescription: 'Miscellaneous villainous activities'
    }
  }

  const categoryCounts = Object.keys(categoryKeywords).reduce((acc, category) => {
    acc[category] = 0
    return acc
  }, {} as Record<string, number>)

  votes.forEach(vote => {
    const titleLower = vote.title.toLowerCase()
    const descriptionLower = vote.description.toLowerCase()

    let categorized = false

    for (const [category, { keywords }] of Object.entries(categoryKeywords)) {
      if (category === 'Other Evil Schemes') continue

      if (keywords.some(keyword =>
        titleLower.includes(keyword) || descriptionLower.includes(keyword)
      )) {
        categoryCounts[category]++
        categorized = true
        break
      }
    }

    if (!categorized) {
      categoryCounts['Other Evil Schemes']++
    }
  })

  // Filter out categories with no votes and sort by count
  const sortedCategories = Object.entries(categoryCounts)
    .filter(([_, count]) => count > 0)
    .sort(([, a], [, b]) => b - a)

  const labels = sortedCategories.map(([category]) => category)
  const data = sortedCategories.map(([, count]) => count)
  const backgroundColor = labels.map((_, index) => VILLAIN_COLORS[index % VILLAIN_COLORS.length])
  const villainDescriptions = labels.map(category => categoryKeywords[category as keyof typeof categoryKeywords].villainDescription)

  return { labels, data, backgroundColor, villainDescriptions }
}

export function IssueCategoryChart({ votes, onCategorySelect }: IssueCategoryChartProps) {
  const [categoryData, setCategoryData] = useState<CategoryData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      setLoading(true)
      const data = categorizeVotes(votes)
      setCategoryData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to categorize votes')
    } finally {
      setLoading(false)
    }
  }, [votes])

  if (!categoryData) {
    return (
      <ChartWrapper
        title="Villainous Scheme Categories"
        loading={loading}
        error={error}
      />
    )
  }

  const chartData = {
    labels: categoryData.labels,
    datasets: [{
      data: categoryData.data,
      backgroundColor: categoryData.backgroundColor,
      borderColor: '#ffffff',
      borderWidth: 2,
      hoverBorderWidth: 3,
      hoverOffset: 8
    }]
  }

  const options = {
    ...BASE_CHART_OPTIONS,
    plugins: {
      ...BASE_CHART_OPTIONS.plugins,
      title: {
        display: false
      },
      tooltip: {
        ...BASE_CHART_OPTIONS.plugins?.tooltip,
        callbacks: {
          title: (context: any) => {
            return context[0].label
          },
          label: (context: any) => {
            const label = context.label
            const value = context.parsed
            const percentage = ((value / votes.length) * 100).toFixed(1)
            return `${value} votes (${percentage}%)`
          },
          afterLabel: (context: any) => {
            const index = context.dataIndex
            return categoryData.villainDescriptions[index]
          }
        }
      },
      legend: {
        ...BASE_CHART_OPTIONS.plugins?.legend,
        position: 'right' as const,
        onClick: (e: any, legendItem: any) => {
          const category = categoryData.labels[legendItem.index]
          onCategorySelect?.(category)
        }
      }
    },
    onClick: (event: any, elements: any) => {
      if (elements.length > 0) {
        const index = elements[0].index
        const category = categoryData.labels[index]
        onCategorySelect?.(category)
      }
    },
    maintainAspectRatio: false
  }

  return (
    <div className="space-y-4">
      <ChartWrapper title="Villainous Scheme Categories">
        <Doughnut data={chartData} options={options} />
      </ChartWrapper>

      {/* Category legend with villain descriptions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {categoryData.labels.map((label, index) => (
          <div
            key={label}
            className="flex items-center space-x-2 p-2 rounded hover:bg-gray-50 cursor-pointer"
            onClick={() => onCategorySelect?.(label)}
          >
            <div
              className="w-4 h-4 rounded flex-shrink-0"
              style={{ backgroundColor: categoryData.backgroundColor[index] }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{label}</p>
              <p className="text-xs text-gray-500 truncate">
                {categoryData.data[index]} votes
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-yellow-50 rounded-lg p-3 border border-yellow-200">
        <p className="text-xs text-yellow-700">
          💡 <strong>Tip:</strong> Click on chart segments or category labels to filter votes by category
        </p>
      </div>
    </div>
  )
}
```

**Deliverables:**
- ✅ Interactive pie/doughnut chart for vote categories
- ✅ Automatic categorization based on vote content
- ✅ Villain-themed category descriptions
- ✅ Click handlers for category filtering integration

**Acceptance Criteria:**
- Categories automatically detect from vote titles and descriptions
- Chart is interactive with click handlers
- Legend displays with villain-themed descriptions
- Performance is good with large dataset

#### **Task 3A.5: Complete Analytics Page Integration**
**Estimated Time:** 2-3 hours

**Actions:**
- Integrate all chart components into analytics dashboard
- Add responsive grid layout for multiple charts
- Implement loading states and error boundaries
- Add page metadata and accessibility features

**Implementation:**
```typescript
// app/analytics/page.tsx - Complete analytics dashboard
import { Suspense } from 'react'
import { Metadata } from 'next'
import { getVotes, getCouncilMembers } from '@/lib/api'
import { AlignmentHeatmap } from '@/components/analytics/AlignmentHeatmap'
import { VotingTrendsChart } from '@/components/analytics/VotingTrendsChart'
import { IssueCategoryChart } from '@/components/analytics/IssueCategoryChart'

export const metadata: Metadata = {
  title: 'Analytics Dashboard - Santa Ana Votes',
  description: 'Advanced analytics and visualizations of Santa Ana City Council voting patterns, member alignments, and villainous schemes.',
}

function AnalyticsSkeleton() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="h-8 bg-gray-200 rounded w-1/2 mx-auto mb-4 animate-pulse"></div>
        <div className="h-6 bg-gray-200 rounded w-3/4 mx-auto animate-pulse"></div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow p-6 animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  )
}

async function AnalyticsContent() {
  try {
    const [votes, councilMembers] = await Promise.all([
      getVotes(),
      getCouncilMembers()
    ])

    return (
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Villainous Analytics Dashboard
          </h1>
          <p className="mt-3 text-xl text-gray-500">
            Deep analysis of {votes.length.toLocaleString()} evil schemes and council conspiracies
          </p>
        </div>

        {/* Primary Charts Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <AlignmentHeatmap members={councilMembers} votes={votes} />
          <VotingTrendsChart votes={votes} />
        </div>

        {/* Secondary Charts Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <IssueCategoryChart votes={votes} />

          {/* Placeholder for future chart */}
          <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Villain Performance Metrics
            </h3>
            <div className="h-64 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <p className="font-medium">Coming in Phase 4</p>
                <p className="text-sm">Advanced villain performance analysis</p>
              </div>
            </div>
          </div>
        </div>

        {/* Insights Summary */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 border border-purple-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Intelligence Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white rounded p-3">
              <p className="text-purple-700">
                <strong>Most Active Villain:</strong> Analysis shows highest participation rates
              </p>
            </div>
            <div className="bg-white rounded p-3">
              <p className="text-blue-700">
                <strong>Evil Success Rate:</strong> {((votes.filter(v => v.outcome === 'Pass').length / votes.length) * 100).toFixed(1)}% of schemes passed
              </p>
            </div>
            <div className="bg-white rounded p-3">
              <p className="text-green-700">
                <strong>Heroic Resistance:</strong> Citizens can track all villainous activities
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  } catch (error) {
    console.error('Analytics dashboard error:', error)
    throw error
  }
}

export default function AnalyticsPage() {
  return (
    <Suspense fallback={<AnalyticsSkeleton />}>
      <AnalyticsContent />
    </Suspense>
  )
}
```

**Deliverables:**
- ✅ Complete analytics dashboard with all chart components
- ✅ Responsive grid layout for optimal viewing
- ✅ Loading states and error boundaries
- ✅ SEO metadata and accessibility features

**Acceptance Criteria:**
- All charts load and display correctly with real data
- Dashboard is responsive on all screen sizes
- Loading states appear smoothly during data fetching
- Error handling provides meaningful feedback

**🛑 Stopping Point 3A:** Complete interactive analytics dashboard with Chart.js visualizations

---

### **Phase 3B: Export Functionality Implementation**
**⏱️ Duration: Days 15-16 | 🔥 Complexity: Medium | 🎯 Priority: Medium**

#### **Task 3B.1: CSV Export API Route**
**Estimated Time:** 3-4 hours

**Actions:**
- Create serverless API route for CSV generation
- Implement data formatting for various export types
- Add error handling and validation
- Include villain-themed metadata in exports

**Implementation:**
```typescript
// app/api/export/csv/route.ts - CSV export serverless function
import { NextRequest, NextResponse } from 'next/server'
import { Vote, CouncilMember, Meeting } from '@/lib/types'

interface ExportRequest {
  type: 'votes' | 'members' | 'meetings'
  data: Vote[] | CouncilMember[] | Meeting[]
  filters?: Record<string, any>
}

function generateCSVHeader(type: ExportRequest['type']): string {
  switch (type) {
    case 'votes':
      return 'ID,Date,Title,Description,Outcome,Ayes,Noes,Abstain,Absent,Meeting ID,Agenda Item,Quality Score\n'
    case 'members':
      return 'ID,Name,Role,District,Term Start,Term End,Active,Villain Name,Evil Plan,Catchphrase\n'
    case 'meetings':
      return 'ID,Date,Type,Total Votes,Duration,Summary\n'
    default:
      throw new Error('Invalid export type')
  }
}

function escapeCSVField(field: any): string {
  if (field === null || field === undefined) return ''

  const str = String(field)

  // If field contains comma, newline, or quotes, wrap in quotes and escape internal quotes
  if (str.includes(',') || str.includes('\n') || str.includes('"')) {
    return `"${str.replace(/"/g, '""')}"`
  }

  return str
}

function generateVotesCSV(votes: Vote[]): string {
  let csv = generateCSVHeader('votes')

  votes.forEach(vote => {
    const row = [
      escapeCSVField(vote.id),
      escapeCSVField(vote.date),
      escapeCSVField(vote.title),
      escapeCSVField(vote.description),
      escapeCSVField(vote.outcome),
      escapeCSVField(vote.tallyAyes),
      escapeCSVField(vote.tallyNoes),
      escapeCSVField(vote.tallyAbstain),
      escapeCSVField(vote.tallyAbsent),
      escapeCSVField(vote.meetingId),
      escapeCSVField(vote.agendaItemNumber),
      escapeCSVField(vote.qualityScore)
    ].join(',')

    csv += row + '\n'
  })

  return csv
}

function generateMembersCSV(members: CouncilMember[]): string {
  let csv = generateCSVHeader('members')

  members.forEach(member => {
    const row = [
      escapeCSVField(member.id),
      escapeCSVField(member.name),
      escapeCSVField(member.role),
      escapeCSVField(member.district || ''),
      escapeCSVField(member.termStart),
      escapeCSVField(member.termEnd),
      escapeCSVField(member.active),
      escapeCSVField(member.villainPersona?.villainName || ''),
      escapeCSVField(member.villainPersona?.evilPlan || ''),
      escapeCSVField(member.villainPersona?.catchphrase || '')
    ].join(',')

    csv += row + '\n'
  })

  return csv
}

function generateMeetingsCSV(meetings: Meeting[]): string {
  let csv = generateCSVHeader('meetings')

  meetings.forEach(meeting => {
    const row = [
      escapeCSVField(meeting.id),
      escapeCSVField(meeting.date),
      escapeCSVField(meeting.type),
      escapeCSVField(meeting.totalVotes),
      escapeCSVField(meeting.duration),
      escapeCSVField(meeting.summary || '')
    ].join(',')

    csv += row + '\n'
  })

  return csv
}

export async function POST(request: NextRequest) {
  try {
    const { type, data, filters }: ExportRequest = await request.json()

    if (!type || !data) {
      return NextResponse.json(
        { error: 'Missing required fields: type and data' },
        { status: 400 }
      )
    }

    let csv: string
    let filename: string

    switch (type) {
      case 'votes':
        csv = generateVotesCSV(data as Vote[])
        filename = `santa-ana-villainous-votes-${new Date().toISOString().split('T')[0]}.csv`
        break
      case 'members':
        csv = generateMembersCSV(data as CouncilMember[])
        filename = `santa-ana-cartoon-villains-${new Date().toISOString().split('T')[0]}.csv`
        break
      case 'meetings':
        csv = generateMeetingsCSV(data as Meeting[])
        filename = `santa-ana-evil-meetings-${new Date().toISOString().split('T')[0]}.csv`
        break
      default:
        return NextResponse.json(
          { error: 'Invalid export type' },
          { status: 400 }
        )
    }

    // Add metadata header
    const metadata = [
      '# Santa Ana Votes - Cartoon Villain Council Export',
      `# Generated: ${new Date().toISOString()}`,
      `# Type: ${type}`,
      `# Records: ${data.length}`,
      filters ? `# Filters: ${JSON.stringify(filters)}` : '',
      '# Note: This is fake data for demonstration purposes',
      ''
    ].filter(Boolean).join('\n')

    const fullCSV = metadata + csv

    return new NextResponse(fullCSV, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-cache'
      }
    })

  } catch (error) {
    console.error('CSV export error:', error)
    return NextResponse.json(
      { error: 'Failed to generate CSV export' },
      { status: 500 }
    )
  }
}
```

**Deliverables:**
- ✅ Serverless CSV export API route
- ✅ Support for votes, members, and meetings export
- ✅ Proper CSV formatting with escaping
- ✅ Villain-themed metadata in export files

**Acceptance Criteria:**
- CSV exports work for all data types
- Files download correctly with proper formatting
- Villain personas are included in member exports
- Error handling provides meaningful responses

#### **Task 3B.2: PDF Export API Route**
**Estimated Time:** 4-5 hours

**Actions:**
- Implement PDF generation using a suitable library
- Create formatted PDF layouts for different data types
- Add Santa Ana branding and villain theming
- Include charts and visualizations in PDFs

**Implementation:**
```typescript
// app/api/export/pdf/route.ts - PDF export serverless function
import { NextRequest, NextResponse } from 'next/server'
import { Vote, CouncilMember, Meeting } from '@/lib/types'

// Note: In a real implementation, you would use a library like jsPDF or Puppeteer
// For this POC, we'll create a simplified HTML-to-PDF approach

interface ExportRequest {
  type: 'votes' | 'members' | 'meetings'
  data: Vote[] | CouncilMember[] | Meeting[]
  filters?: Record<string, any>
}

function generatePDFHTML(type: ExportRequest['type'], data: any[], filters?: Record<string, any>): string {
  const currentDate = new Date().toLocaleDateString()
  const title = {
    votes: 'Villainous Votes Database',
    members: 'Cartoon Villain Council Members',
    meetings: 'Evil Council Meetings Archive'
  }[type]

  let tableHTML = ''

  switch (type) {
    case 'votes':
      tableHTML = generateVotesTable(data as Vote[])
      break
    case 'members':
      tableHTML = generateMembersTable(data as CouncilMember[])
      break
    case 'meetings':
      tableHTML = generateMeetingsTable(data as Meeting[])
      break
  }

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>${title} - Santa Ana Votes</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          margin: 0;
          padding: 20px;
          background: white;
          color: #374151;
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 3px solid #1e3a8a;
        }
        .header h1 {
          color: #1e3a8a;
          margin: 0 0 10px 0;
          font-size: 28px;
        }
        .header .subtitle {
          color: #7c3aed;
          font-size: 16px;
          font-style: italic;
        }
        .meta-info {
          background: #f3f4f6;
          padding: 15px;
          border-radius: 8px;
          margin-bottom: 20px;
          font-size: 14px;
        }
        .meta-info strong {
          color: #1e3a8a;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 20px;
          font-size: 12px;
        }
        th {
          background: #1e3a8a;
          color: white;
          padding: 12px 8px;
          text-align: left;
          font-weight: 600;
        }
        td {
          padding: 8px;
          border-bottom: 1px solid #e5e7eb;
          vertical-align: top;
        }
        tr:nth-child(even) {
          background: #f9fafb;
        }
        .villain-name {
          color: #7c3aed;
          font-weight: 600;
        }
        .outcome-pass { color: #059669; font-weight: 600; }
        .outcome-fail { color: #dc2626; font-weight: 600; }
        .outcome-tie { color: #d97706; font-weight: 600; }
        .outcome-continued { color: #6b7280; font-weight: 600; }
        .footer {
          margin-top: 30px;
          padding-top: 20px;
          border-top: 2px solid #e5e7eb;
          text-align: center;
          font-size: 12px;
          color: #6b7280;
        }
        .disclaimer {
          background: #fef3c7;
          border: 1px solid #f59e0b;
          padding: 10px;
          border-radius: 6px;
          margin-top: 20px;
          font-size: 11px;
          text-align: center;
        }
        @media print {
          body { margin: 0; }
          .header { page-break-after: avoid; }
          table { page-break-inside: auto; }
          tr { page-break-inside: avoid; page-break-after: auto; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Santa Ana Votes</h1>
        <div class="subtitle">${title}</div>
      </div>

      <div class="meta-info">
        <strong>Export Details:</strong><br>
        Generated: ${currentDate}<br>
        Type: ${type}<br>
        Records: ${data.length}<br>
        ${filters ? `Filters Applied: ${JSON.stringify(filters, null, 2)}` : 'No filters applied'}
      </div>

      ${tableHTML}

      <div class="footer">
        <p>Santa Ana Votes - Cartoon Villain Council Transparency Platform</p>
        <p>Generated on ${currentDate}</p>
      </div>

      <div class="disclaimer">
        <strong>Disclaimer:</strong> This is fake data created for demonstration purposes.
        Real Santa Ana City Council members are dedicated public servants, not cartoon villains!
      </div>
    </body>
    </html>
  `
}

function generateVotesTable(votes: Vote[]): string {
  const rows = votes.slice(0, 100).map(vote => `
    <tr>
      <td>${vote.date}</td>
      <td style="max-width: 200px;">${vote.title}</td>
      <td class="outcome-${vote.outcome.toLowerCase()}">${vote.outcome}</td>
      <td>${vote.tallyAyes}</td>
      <td>${vote.tallyNoes}</td>
      <td>${vote.tallyAbstain}</td>
      <td>${vote.meetingId}</td>
      <td>${vote.agendaItemNumber}</td>
    </tr>
  `).join('')

  return `
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Title</th>
          <th>Outcome</th>
          <th>Ayes</th>
          <th>Noes</th>
          <th>Abstain</th>
          <th>Meeting</th>
          <th>Item #</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
    ${votes.length > 100 ? `<p><em>Showing first 100 of ${votes.length} votes. Download CSV for complete data.</em></p>` : ''}
  `
}

function generateMembersTable(members: CouncilMember[]): string {
  const rows = members.map(member => `
    <tr>
      <td>${member.name}</td>
      <td>${member.role}</td>
      <td>${member.district || 'At-Large'}</td>
      <td>${member.active ? 'Active' : 'Inactive'}</td>
      <td class="villain-name">${member.villainPersona?.villainName || 'N/A'}</td>
      <td style="max-width: 200px;">${member.villainPersona?.evilPlan || 'N/A'}</td>
      <td style="max-width: 150px; font-style: italic;">"${member.villainPersona?.catchphrase || 'N/A'}"</td>
    </tr>
  `).join('')

  return `
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Role</th>
          <th>District</th>
          <th>Status</th>
          <th>Villain Name</th>
          <th>Evil Plan</th>
          <th>Catchphrase</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
  `
}

function generateMeetingsTable(meetings: Meeting[]): string {
  const rows = meetings.slice(0, 50).map(meeting => `
    <tr>
      <td>${meeting.date}</td>
      <td style="text-transform: capitalize;">${meeting.type.replace('_', ' ')}</td>
      <td>${meeting.totalVotes}</td>
      <td>${Math.floor(meeting.duration / 60)}h ${meeting.duration % 60}m</td>
      <td style="max-width: 300px;">${meeting.summary || 'No summary available'}</td>
    </tr>
  `).join('')

  return `
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Type</th>
          <th>Total Votes</th>
          <th>Duration</th>
          <th>Summary</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
    ${meetings.length > 50 ? `<p><em>Showing first 50 of ${meetings.length} meetings. Download CSV for complete data.</em></p>` : ''}
  `
}

export async function POST(request: NextRequest) {
  try {
    const { type, data, filters }: ExportRequest = await request.json()

    if (!type || !data) {
      return NextResponse.json(
        { error: 'Missing required fields: type and data' },
        { status: 400 }
      )
    }

    const html = generatePDFHTML(type, data, filters)

    // In a real implementation, you would convert HTML to PDF here
    // For this POC, we'll return the HTML that can be printed to PDF

    const filename = {
      votes: `santa-ana-villainous-votes-${new Date().toISOString().split('T')[0]}.html`,
      members: `santa-ana-cartoon-villains-${new Date().toISOString().split('T')[0]}.html`,
      meetings: `santa-ana-evil-meetings-${new Date().toISOString().split('T')[0]}.html`
    }[type]

    return new NextResponse(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-cache'
      }
    })

  } catch (error) {
    console.error('PDF export error:', error)
    return NextResponse.json(
      { error: 'Failed to generate PDF export' },
      { status: 500 }
    )
  }
}
```

**Deliverables:**
- ✅ Serverless PDF export API route (HTML format for POC)
- ✅ Formatted PDF layouts with Santa Ana branding
- ✅ Villain-themed styling and content
- ✅ Support for all data types with appropriate formatting

**Acceptance Criteria:**
- PDF exports generate correctly for all data types
- Files include proper Santa Ana branding and villain theming
- Large datasets are handled with pagination
- Downloads work correctly in browsers

#### **Task 3B.3: Export Integration in UI Components**
**Estimated Time:** 2-3 hours

**Actions:**
- Update existing export buttons to call API routes
- Add loading states and progress indicators
- Implement error handling for export failures
- Add success notifications and download feedback

**Implementation:**
```typescript
// lib/exportUtils.ts - Export utility functions
import { Vote, CouncilMember, Meeting } from '@/lib/types'

export type ExportFormat = 'csv' | 'pdf'
export type ExportType = 'votes' | 'members' | 'meetings'

interface ExportOptions {
  type: ExportType
  format: ExportFormat
  data: Vote[] | CouncilMember[] | Meeting[]
  filters?: Record<string, any>
  filename?: string
}

export async function exportData({
  type,
  format,
  data,
  filters,
  filename
}: ExportOptions): Promise<void> {
  try {
    const endpoint = `/api/export/${format}`

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type,
        data,
        filters
      })
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Export failed')
    }

    // Get the blob data
    const blob = await response.blob()

    // Get filename from response headers or use default
    const contentDisposition = response.headers.get('Content-Disposition')
    const defaultFilename = filename || `santa-ana-${type}-export.${format === 'pdf' ? 'html' : format}`
    const extractedFilename = contentDisposition?.match(/filename="(.+)"/)?.[1] || defaultFilename

    // Create download link
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = extractedFilename
    document.body.appendChild(link)
    link.click()

    // Cleanup
    window.URL.revokeObjectURL(url)
    document.body.removeChild(link)

  } catch (error) {
    console.error('Export error:', error)
    throw error
  }
}

// Updated VoteSearchForm component with working export
// components/votes/VoteSearchForm.tsx (updated export handlers)
export function VoteSearchForm({ members, onSearch, onExport, loading = false }: VoteSearchFormProps) {
  const [exportLoading, setExportLoading] = useState<ExportFormat | null>(null)
  const [exportError, setExportError] = useState<string | null>(null)

  const handleExport = async (format: ExportFormat) => {
    try {
      setExportLoading(format)
      setExportError(null)

      // Get current votes data (this should be passed from parent component)
      const votes = await getVotes(filters) // Assuming filters are available

      await exportData({
        type: 'votes',
        format,
        data: votes,
        filters
      })

      // Success notification (you could use a toast library here)
      console.log(`Successfully exported ${votes.length} votes as ${format.toUpperCase()}`)

    } catch (error) {
      const message = error instanceof Error ? error.message : 'Export failed'
      setExportError(message)
      console.error('Export error:', error)
    } finally {
      setExportLoading(null)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
      {/* ... existing form content ... */}

      {/* Updated Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 sm:space-x-4">
        {/* ... existing clear filters button ... */}

        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleExport('csv')}
            disabled={exportLoading !== null}
            className="flex items-center px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors disabled:opacity-50"
          >
            {exportLoading === 'csv' ? (
              <div className="animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full mr-2"></div>
            ) : (
              <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
            )}
            Export CSV
          </button>

          <button
            onClick={() => handleExport('pdf')}
            disabled={exportLoading !== null}
            className="flex items-center px-4 py-2 text-sm font-medium text-purple-700 bg-purple-50 rounded-md hover:bg-purple-100 transition-colors disabled:opacity-50"
          >
            {exportLoading === 'pdf' ? (
              <div className="animate-spin h-4 w-4 border-2 border-purple-500 border-t-transparent rounded-full mr-2"></div>
            ) : (
              <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
            )}
            Export PDF
          </button>
        </div>
      </div>

      {/* Export Error Display */}
      {exportError && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-700">
            <strong>Export Failed:</strong> {exportError}
          </p>
        </div>
      )}

      {/* ... rest of existing form content ... */}
    </div>
  )
}
```

**Deliverables:**
- ✅ Complete export utility functions
- ✅ Updated UI components with working export buttons
- ✅ Loading states and error handling for exports
- ✅ Success feedback and download management

**Acceptance Criteria:**
- Export buttons work correctly for all data types
- Loading states appear during export processing
- Error messages are user-friendly and actionable
- Downloads trigger correctly in all browsers

**🛑 Stopping Point 3B:** Complete export functionality with CSV and PDF generation

---

## **Deliverables and Acceptance Criteria**

### **Phase 3 Final Deliverables**

1. **Interactive Analytics Dashboard**
   - ✅ Member alignment heatmap with Chart.js
   - ✅ Voting trends timeline with outcome breakdowns
   - ✅ Issue category breakdown with interactive pie charts
   - ✅ Villain-themed analytics insights and descriptions

2. **Complete Export Functionality**
   - ✅ CSV export for votes, members, and meetings
   - ✅ PDF export with Santa Ana branding and villain theming
   - ✅ Export integration in all search interfaces
   - ✅ Loading states and error handling for exports

3. **Performance Enhancements**
   - ✅ Chart.js lazy loading for better performance
   - ✅ Responsive chart layouts for all screen sizes
   - ✅ Optimized data processing for large datasets
   - ✅ Error boundaries for chart components

4. **Enhanced User Experience**
   - ✅ Interactive chart elements with hover details
   - ✅ Villain-themed analytics descriptions
   - ✅ Comprehensive loading states for all components
   - ✅ Export progress indicators and feedback

### **Final Acceptance Criteria**

- [ ] All charts load and display correctly with the comprehensive fake dataset
- [ ] Export functionality works for all data types (votes, members, meetings)
- [ ] Charts are interactive with proper hover states and tooltips
- [ ] Analytics insights provide meaningful villain-themed context
- [ ] Performance is acceptable for large datasets (< 3s load times)
- [ ] All components are responsive and accessible
- [ ] Error handling provides user-friendly feedback
- [ ] Export files include proper metadata and disclaimer

## **Next Phase Preparation**

### **Phase 4 Dependencies Created**
- ✅ Complete analytics framework ready for optimization
- ✅ Export functionality fully implemented and tested
- ✅ Performance baseline established for improvement
- ✅ Chart components ready for lazy loading enhancements

### **Recommended Phase 4 Starting Points**
1. **Performance Optimization**: Add lazy loading for Chart.js components
2. **SEO Enhancement**: Complete metadata implementation across all pages
3. **Accessibility Improvements**: Add WCAG 2.1 AA compliance features
4. **Production Deployment**: Vercel optimization and configuration

### **Technical Debt & Notes**
- Consider implementing proper PDF generation library (puppeteer/jsPDF)
- Add comprehensive test suite for export functionality
- Optimize chart rendering for mobile devices
- Consider adding chart export functionality (save charts as images)

## **Completion Checklist**

### **Before Marking Phase 3 Complete**
- [ ] All 2 sub-phases (3A, 3B) completed successfully
- [ ] All analytics charts render correctly with real data
- [ ] Export functionality tested for all data types
- [ ] Performance benchmarks met for analytics dashboard
- [ ] Villain theming consistent across all analytics
- [ ] Code follows project guidelines and is well-documented
- [ ] **Update main [IMPLEMENTATION_PHASES.md](../../phase1/plan/IMPLEMENTATION_PHASES.md) to mark Phase 3 as ✅ COMPLETED**

### **Handoff to Phase 4**
- [ ] Phase 3 code committed and deployed for testing
- [ ] Phase 4 team briefed on performance optimization opportunities
- [ ] Analytics component architecture documented
- [ ] Export functionality requirements validated

---

**🎯 Success Metric:** Phase 3 is complete when stakeholders can explore comprehensive analytics dashboards showing voting patterns and member alignments, export data in multiple formats, and experience a fully featured analytics platform that provides deep insights into the cartoon villain council's activities.

**📋 Next Step:** Proceed to [Phase 4 Detailed Plan](../phase4/plan/PHASE4_DETAILED_PLAN.md) for performance optimization, SEO enhancement, accessibility improvements, and production deployment.