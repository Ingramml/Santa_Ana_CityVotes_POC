/**
 * Santa Ana CityVotes POC - Centralized TypeScript Interfaces
 * Phase 1C: Data Integration Layer Types
 *
 * Consolidates all data types for consistent API integration
 * Prepared for future backend integration
 */

// ============================================================================
// CORE DATA INTERFACES
// ============================================================================

export interface CouncilMember {
  id: string
  name: string
  role: 'Mayor' | 'Mayor Pro Tem' | 'Council Member'
  district?: number
  termStart: string
  termEnd: string
  termNumber: number
  active: boolean
  photoUrl: string
  biography: {
    birthDate: string
    education: string[]
    career: string[]
    communityInvolvement: string[]
    politicalBackground: string
    personalLife: string
  }
  contactInfo: {
    email: string
    phone: string
    officeAddress: string
    districtOffice?: string
  }
  committees: {
    chair: string[]
    member: string[]
  }
  politicalAlignment: 'Progressive' | 'Business' | 'Moderate'
  socialMedia: {
    twitter?: string
    facebook?: string
    instagram?: string
    website?: string
  }
  // Enhanced: Villain persona integration
  villainPersona?: VillainProfile
}

export interface Meeting {
  id: string
  date: string
  type: 'Regular' | 'Special' | 'Emergency'
  title: string
  agendaUrl: string
  minutesUrl: string
  videoUrl?: string
  totalVotes: number
  duration: number // minutes
  attendance: Record<string, boolean>
}

export interface Vote {
  id: string
  meetingId: string
  agendaItemNumber: string
  title: string
  description: string
  outcome: 'Pass' | 'Fail' | 'Tie' | 'Continued'
  date: string
  tallyAyes: number
  tallyNoes: number
  tallyAbstain: number
  tallyAbsent: number
  tallyRecused?: number
  memberVotes: Record<string, {
    position: 'Aye' | 'No' | 'Abstain' | 'Absent' | 'Recused'
    memberId: string
    memberName: string
    recusalReason?: string
  }>
  motionText?: string
  mover?: string
  seconder?: string
  qualityScore: number
  relatedResolutionId?: string
  category: string
}

export interface Resolution {
  id: string
  number: string
  title: string
  category: 'Ceremonial' | 'Policy' | 'Emergency' | 'Commemorative' | 'Administrative'
  description: string
  fullText: string
  dateIntroduced: string
  dateAdopted?: string
  status: 'Adopted' | 'Failed' | 'Pending' | 'Withdrawn'
  sponsor: string
  cosponsors: string[]
  meetingId: string
  voteId?: string
  links: {
    videoUrl: string
    documentUrl: string
    audioUrl?: string
  }
  tags: string[]
  qualityScore: number
}

// ============================================================================
// VILLAIN COUNCIL INTEGRATION
// ============================================================================

export interface VillainProfile {
  id: string
  villainName: string
  realName: string
  role: 'Mayor' | 'Mayor Pro Tem' | 'Council Member'
  district?: number
  villainType: string
  evilPlan: string
  weakness: string
  catchphrase: string
  imagePrompt: string
  backgroundColor: string
  politicalAlignment: 'Progressive' | 'Business' | 'Moderate'
}

// ============================================================================
// FILTER AND SEARCH INTERFACES
// ============================================================================

export interface DateRange {
  start: Date
  end: Date
}

export interface VoteFilters {
  dateRange?: DateRange
  memberIds?: string[]
  outcomes?: ('Pass' | 'Fail' | 'Tie' | 'Continued')[]
  categories?: string[]
  searchTerm?: string
  agendaItemNumber?: string
  hasMotionText?: boolean
}

export interface MeetingFilters {
  dateRange?: DateRange
  types?: ('Regular' | 'Special' | 'Emergency')[]
  searchTerm?: string
  hasVideo?: boolean
  minDuration?: number
  maxDuration?: number
}

export interface ResolutionFilters {
  dateRange?: DateRange
  categories?: ('Ceremonial' | 'Policy' | 'Emergency' | 'Commemorative' | 'Administrative')[]
  statuses?: ('Adopted' | 'Failed' | 'Pending' | 'Withdrawn')[]
  sponsorIds?: string[]
  searchTerm?: string
  tags?: string[]
}

export interface CouncilMemberFilters {
  roles?: ('Mayor' | 'Mayor Pro Tem' | 'Council Member')[]
  districts?: number[]
  politicalAlignments?: ('Progressive' | 'Business' | 'Moderate')[]
  active?: boolean
  searchTerm?: string
  committees?: string[]
}

// ============================================================================
// ANALYTICS AND DASHBOARD INTERFACES
// ============================================================================

export interface DashboardStats {
  totalVotes: number
  totalMeetings: number
  totalResolutions: number
  totalMembers: number
  activeMembers: number
  recentMeetingDate: string
  averageAttendance: number
  pendingResolutions: number
  timespan: string
  lastUpdated: string
}

export interface MemberVotingStats {
  memberId: string
  memberName: string
  villainName?: string
  totalVotes: number
  ayeVotes: number
  noVotes: number
  abstainVotes: number
  absentVotes: number
  recusedVotes: number
  attendanceRate: number
  agreementRate: number // agreement with majority
  leadershipScore: number // motions made, committees chaired
}

export interface VotingTrendData {
  date: string
  totalVotes: number
  passRate: number
  attendanceRate: number
  categories: Record<string, number>
}

export interface AlignmentMatrix {
  members: string[]
  villainNames?: string[]
  matrix: number[][] // agreement percentages between members
  overallCohesion: number
}

export interface CategoryBreakdown {
  category: string
  count: number
  percentage: number
  passRate: number
  averageAttendance: number
}

// ============================================================================
// API RESPONSE INTERFACES
// ============================================================================

export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
  timestamp: string
  meta?: {
    total?: number
    page?: number
    limit?: number
    hasNext?: boolean
    hasPrevious?: boolean
  }
}

export interface ApiError {
  success: false
  error: string
  code?: string
  details?: any
  timestamp: string
}

export interface PaginationParams {
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface SearchParams {
  query?: string
  filters?: Record<string, any>
  pagination?: PaginationParams
}

// ============================================================================
// LOADING STATE INTERFACES
// ============================================================================

export interface LoadingState<T> {
  data: T | null
  loading: boolean
  error: string | null
  lastUpdated: Date | null
}

export interface AsyncOperation<T> {
  execute: () => Promise<T>
  loading: boolean
  error: string | null
  data: T | null
}

// ============================================================================
// ENHANCED DATA INTERFACES (FUTURE-READY)
// ============================================================================

export interface AttendanceRecord {
  memberId: string
  memberName: string
  meetingId: string
  meetingDate: string
  present: boolean
  excusedAbsence?: boolean
  arrivalTime?: string
  departureTime?: string
}

export interface CommitteeAssignment {
  memberId: string
  committeeId: string
  committeeName: string
  role: 'Chair' | 'Vice Chair' | 'Member'
  startDate: string
  endDate?: string
  active: boolean
}

export interface VotingPattern {
  memberId: string
  categoryPreferences: Record<string, number> // category -> support rate
  alignmentScore: number
  independenceScore: number
  consistencyScore: number
  leadershipIndicators: {
    motionsMade: number
    secondsProvided: number
    committeesChaired: number
  }
}

// ============================================================================
// EXPORT/IMPORT INTERFACES
// ============================================================================

export interface ExportOptions {
  format: 'csv' | 'pdf' | 'json' | 'excel'
  dateRange?: DateRange
  includeFields?: string[]
  filters?: any
  fileName?: string
}

export interface ExportResult {
  success: boolean
  fileName: string
  downloadUrl: string
  fileSize: number
  recordCount: number
  generatedAt: string
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

export type EntityType = 'vote' | 'meeting' | 'resolution' | 'member'

export type SortDirection = 'asc' | 'desc'

export type DataStatus = 'loading' | 'success' | 'error' | 'idle'

export type ActionType =
  | 'FETCH_START'
  | 'FETCH_SUCCESS'
  | 'FETCH_ERROR'
  | 'FILTER_CHANGE'
  | 'SORT_CHANGE'
  | 'RESET'

// ============================================================================
// VILLAIN-ENHANCED UTILITY TYPES
// ============================================================================

export interface VillainEnhancedMember extends CouncilMember {
  villainPersona: VillainProfile
  evilMetrics: {
    schemesCompleted: number
    plotTwists: number
    heroicMoments: number // when they vote against character
    catchphraseUsage: number
  }
}

export interface VillainCouncilStats {
  totalVillains: number
  activeSchemes: number
  completedPlots: number
  heroicInterventions: number
  mostDiabolicalMember: string
  mostReformedMember: string
  councilChaosLevel: 'Low' | 'Medium' | 'High' | 'Maximum Evil'
}

// ============================================================================
// DEVELOPMENT VS PRODUCTION DATA SOURCES
// ============================================================================

export interface DataSourceConfig {
  mode: 'development' | 'production'
  baseUrl: string
  apiKey?: string
  timeout: number
  retryAttempts: number
  cacheDuration: number
  offlineSupport: boolean
}

export interface FakeDataConfig {
  useVillainPersonas: boolean
  dataSize: 'small' | 'medium' | 'large'
  includeEdgeCases: boolean
  simulateLatency: boolean
  simulateErrors: boolean
}

// ============================================================================
// TYPE GUARDS AND UTILITIES
// ============================================================================

export const isCouncilMember = (obj: any): obj is CouncilMember => {
  return obj && typeof obj.id === 'string' && typeof obj.name === 'string' && obj.role
}

export const isVote = (obj: any): obj is Vote => {
  return obj && typeof obj.id === 'string' && typeof obj.meetingId === 'string' && obj.outcome
}

export const isMeeting = (obj: any): obj is Meeting => {
  return obj && typeof obj.id === 'string' && typeof obj.date === 'string' && obj.type
}

export const isResolution = (obj: any): obj is Resolution => {
  return obj && typeof obj.id === 'string' && typeof obj.number === 'string' && obj.category
}

export const hasVillainPersona = (member: CouncilMember): member is VillainEnhancedMember => {
  return !!member.villainPersona
}