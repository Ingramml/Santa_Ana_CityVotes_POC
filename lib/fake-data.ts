/**
 * Santa Ana CityVotes Comprehensive Fake Data Generation System
 * Generates realistic municipal government data for POC demonstration
 * Based on FAKE_DATA_GENERATION_PLAN.md specifications
 */

// Core interfaces matching the plan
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

// Fake data constants
const FAKE_NAMES = {
  hispanic: [
    'María Elena García', 'José Antonio Ruiz', 'Ana Isabel Morales', 'Carlos Eduardo Hernández',
    'Rosa María Vásquez', 'Miguel Ángel Jiménez', 'Carmen Teresa López', 'Francisco Javier Martínez',
    'Elena Patricia Rodríguez', 'Roberto Carlos Sánchez', 'Guadalupe Flores', 'Arturo Mendoza'
  ],
  other: [
    'David Chen', 'Jennifer Liu', 'Michael Johnson', 'Sarah Williams', 'Robert Kim',
    'Amanda Thompson', 'James Park', 'Lisa Anderson'
  ]
}

const EDUCATION_OPTIONS = {
  local: [
    'Santa Ana College',
    'Cal State Fullerton - Business Administration',
    'UC Irvine - Public Policy',
    'Chapman University - Political Science',
    'Cal State Long Beach - Education',
    'Saddleback College - Business'
  ],
  external: [
    'UCLA - Law',
    'USC - Public Administration',
    'Stanford University - Economics',
    'UC Berkeley - Environmental Science',
    'San Diego State - Social Work',
    'Pepperdine University - Business'
  ]
}

const CAREER_BACKGROUNDS = {
  business: [
    'Small Business Owner - Family Restaurant',
    'Commercial Real Estate Agent',
    'Regional Sales Manager - Construction Company',
    'Insurance Agency Owner',
    'Retail Store Manager',
    'Banking Executive'
  ],
  education: [
    'Elementary School Teacher',
    'High School Principal',
    'Community College Instructor',
    'Education Policy Analyst',
    'School District Administrator',
    'After-School Program Director'
  ],
  legal: [
    'Immigration Attorney',
    'Public Defender',
    'City Legal Counsel',
    'Corporate Lawyer',
    'Family Law Attorney',
    'Legal Aid Director'
  ],
  nonprofit: [
    'Community Organizer',
    'Nonprofit Executive Director',
    'Social Worker',
    'Youth Program Coordinator',
    'Housing Advocate',
    'Healthcare Outreach Coordinator'
  ],
  healthcare: [
    'Registered Nurse',
    'Hospital Administrator',
    'Public Health Coordinator',
    'Medical Office Manager',
    'Physical Therapist',
    'Healthcare Policy Analyst'
  ]
}

const COMMITTEES = [
  'Budget & Finance',
  'Public Safety & Emergency Services',
  'Planning & Land Use',
  'Parks, Recreation & Community Services',
  'Transportation & Infrastructure',
  'Economic Development & Tourism',
  'Personnel & Legislative'
]

const VOTE_CATEGORIES = {
  'Budget': ['Personnel', 'Capital Expenditures', 'Emergency Funding', 'Revenue/Taxation'],
  'Zoning/Development': ['Residential Zoning', 'Commercial Development', 'Mixed-Use Projects', 'Variance Requests'],
  'Infrastructure': ['Street Improvements', 'Water/Sewer Systems', 'Technology/Broadband', 'Public Transportation'],
  'Public Safety': ['Police Department', 'Fire Department', 'Emergency Services'],
  'Parks/Recreation': ['Facility Improvements', 'Program Funding', 'Maintenance Contracts', 'New Park Development'],
  'Business/Economic': ['Business Licenses', 'Development Incentives', 'Economic Development', 'Business Regulations'],
  'Administrative': ['Personnel Matters', 'Contract Approvals', 'Policy Updates', 'Ceremonial/Proclamations']
}

const RESOLUTION_CATEGORIES = {
  'Ceremonial': {
    weight: 0.4,
    topics: [
      'Recognizing National Small Business Week',
      'Honoring Veterans Day',
      'Celebrating Hispanic Heritage Month',
      'Recognizing Outstanding Community Volunteer',
      'Proclaiming Earth Day',
      'Honoring Local High School Champions'
    ]
  },
  'Policy': {
    weight: 0.3,
    topics: [
      'Supporting State Housing Legislation',
      'Establishing Climate Action Goals',
      'Regional Transportation Coordination',
      'Public Safety Policy Statement',
      'Economic Development Strategy',
      'Affordable Housing Support'
    ]
  },
  'Commemorative': {
    weight: 0.15,
    topics: [
      'Memorial for Former Council Member',
      'Celebrating City 150th Anniversary',
      'Honoring Fallen Police Officer',
      'Recognizing Community Leader Legacy',
      'Memorial Garden Dedication'
    ]
  },
  'Emergency': {
    weight: 0.1,
    topics: [
      'COVID-19 Emergency Declaration',
      'Wildfire Emergency Response',
      'Infrastructure Emergency Repair',
      'Public Health Emergency',
      'Flood Emergency Declaration'
    ]
  },
  'Administrative': {
    weight: 0.05,
    topics: [
      'Committee Restructuring',
      'Meeting Schedule Adjustment',
      'Internal Policy Update',
      'Personnel Policy Revision'
    ]
  }
}

// Utility functions
function randomChoice<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

function randomChoices<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function generateId(prefix: string, index?: number): string {
  const suffix = index !== undefined ? `-${index.toString().padStart(3, '0')}` : `-${Date.now()}`
  return `${prefix}${suffix}`
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0]
}

// Generate Council Members
export function generateCouncilMembers(): CouncilMember[] {
  const members: CouncilMember[] = []

  // Generate Mayor
  const mayorName = randomChoice([...FAKE_NAMES.hispanic, ...FAKE_NAMES.other])
  const mayor: CouncilMember = {
    id: 'mayor',
    name: mayorName,
    role: 'Mayor',
    termStart: '2020-12-07',
    termEnd: '2024-12-07',
    termNumber: 2,
    active: true,
    photoUrl: '/images/council/mayor-headshot.jpg',
    biography: {
      birthDate: '1975-08-15',
      education: [
        randomChoice(EDUCATION_OPTIONS.local),
        randomChoice(EDUCATION_OPTIONS.external)
      ],
      career: [
        'Community Organizer (5 years)',
        'Nonprofit Executive Director (8 years)',
        'City Planning Commissioner (4 years)',
        'Council Member District 3 (4 years)'
      ],
      communityInvolvement: [
        'Santa Ana Chamber of Commerce Board',
        'United Way Orange County Volunteer',
        'Youth Soccer League Coach',
        'Habitat for Humanity Volunteer'
      ],
      politicalBackground: 'First elected to council in 2016, became mayor in 2020. Known for collaborative leadership and community engagement.',
      personalLife: 'Married with two children. Enjoys hiking and community gardening. Fluent in Spanish and English.'
    },
    contactInfo: {
      email: 'mayor@santa-ana.org',
      phone: '(714) 647-5400',
      officeAddress: '20 Civic Center Plaza, Santa Ana, CA 92701'
    },
    committees: {
      chair: ['Executive Committee'],
      member: ['Budget & Finance', 'Economic Development & Tourism']
    },
    politicalAlignment: 'Moderate',
    socialMedia: {
      twitter: '@SantaAnaMayor',
      facebook: 'facebook.com/santaanamayor',
      website: 'www.santa-ana.org/mayor'
    }
  }
  members.push(mayor)

  // Generate 6 District Council Members
  for (let district = 1; district <= 6; district++) {
    const isHispanic = Math.random() < 0.6 // 60% Hispanic as per plan
    const memberName = randomChoice(isHispanic ? FAKE_NAMES.hispanic : FAKE_NAMES.other)
    const politicalAlignment = randomChoice(['Progressive', 'Business', 'Moderate'] as const)

    const startYear = randomChoice([2016, 2018, 2020, 2022]) // Staggered terms
    const member: CouncilMember = {
      id: `council-member-district-${district}`,
      name: memberName,
      role: district === 1 ? 'Mayor Pro Tem' : 'Council Member',
      district,
      termStart: `${startYear}-12-07`,
      termEnd: `${startYear + 4}-12-07`,
      termNumber: startYear <= 2020 ? 2 : 1,
      active: true,
      photoUrl: `/images/council/district-${district}-headshot.jpg`,
      biography: generateMemberBiography(politicalAlignment),
      contactInfo: {
        email: `district${district}@santa-ana.org`,
        phone: `(714) 647-540${district}`,
        officeAddress: '20 Civic Center Plaza, Santa Ana, CA 92701',
        districtOffice: `${district * 100} Main Street, Santa Ana, CA 92701`
      },
      committees: generateCommitteeAssignments(politicalAlignment),
      politicalAlignment,
      socialMedia: {
        twitter: `@SACouncilD${district}`,
        facebook: `facebook.com/santaanadistrict${district}`
      }
    }
    members.push(member)
  }

  return members
}

function generateMemberBiography(alignment: string) {
  const backgrounds = alignment === 'Progressive' ? ['education', 'nonprofit'] :
                    alignment === 'Business' ? ['business', 'legal'] :
                    ['healthcare', 'legal', 'business']

  const background = randomChoice(backgrounds)
  const educationLocal = randomChoice(EDUCATION_OPTIONS.local)
  const educationExternal = Math.random() < 0.3 ? randomChoice(EDUCATION_OPTIONS.external) : null

  return {
    birthDate: `19${randomBetween(65, 85)}-${randomBetween(1, 12).toString().padStart(2, '0')}-${randomBetween(1, 28).toString().padStart(2, '0')}`,
    education: educationExternal ? [educationLocal, educationExternal] : [educationLocal],
    career: randomChoices(CAREER_BACKGROUNDS[background as keyof typeof CAREER_BACKGROUNDS], 3),
    communityInvolvement: [
      'PTA Parent Volunteer',
      'Neighborhood Watch Coordinator',
      randomChoice(['Rotary Club Member', 'Lions Club Member', 'Kiwanis Member']),
      randomChoice(['Youth Sports Coach', 'Community Garden Volunteer', 'Senior Center Volunteer'])
    ],
    politicalBackground: `Elected to city council with strong community support. Focuses on ${alignment === 'Progressive' ? 'social justice and environmental issues' : alignment === 'Business' ? 'economic development and fiscal responsibility' : 'pragmatic solutions and coalition building'}.`,
    personalLife: `${randomChoice(['Married with children', 'Single parent', 'Married, no children'])}. Enjoys ${randomChoice(['reading', 'cycling', 'gardening', 'cooking', 'hiking'])} and ${randomChoice(['volunteering', 'community events', 'local sports', 'cultural activities'])}.`
  }
}

function generateCommitteeAssignments(alignment: string) {
  const chairCommittees = []
  const memberCommittees = []

  if (alignment === 'Progressive') {
    chairCommittees.push(randomChoice(['Parks, Recreation & Community Services', 'Personnel & Legislative']))
    memberCommittees.push('Budget & Finance', 'Transportation & Infrastructure')
  } else if (alignment === 'Business') {
    chairCommittees.push(randomChoice(['Budget & Finance', 'Economic Development & Tourism']))
    memberCommittees.push('Planning & Land Use', 'Transportation & Infrastructure')
  } else {
    chairCommittees.push(randomChoice(['Planning & Land Use', 'Public Safety & Emergency Services']))
    memberCommittees.push('Budget & Finance', 'Parks, Recreation & Community Services')
  }

  return {
    chair: chairCommittees,
    member: memberCommittees
  }
}

// Generate Meeting Schedule
export function generateMeetings(members: CouncilMember[]): Meeting[] {
  const meetings: Meeting[] = []
  const startDate = new Date('2012-01-01')
  const endDate = new Date('2024-12-31')

  let meetingCount = 0

  for (let year = 2012; year <= 2024; year++) {
    for (let month = 1; month <= 12; month++) {
      // Skip some December meetings (holiday break)
      const meetingsThisMonth = month === 12 ? 2 : month === 8 ? 3 : 4

      for (let meetingNum = 1; meetingNum <= meetingsThisMonth; meetingNum++) {
        meetingCount++

        // Calculate meeting date (2nd and 4th Tuesday, plus additional meetings)
        const meetingDate = new Date(year, month - 1, 1)
        if (meetingNum <= 2) {
          // Regular meetings - 2nd and 4th Tuesday
          const firstTuesday = getFirstTuesday(year, month)
          meetingDate.setDate(firstTuesday + (meetingNum - 1) * 14)
        } else {
          // Additional meetings - random dates
          meetingDate.setDate(randomBetween(1, 28))
        }

        const meetingType = meetingNum <= 2 ? 'Regular' : randomChoice(['Special', 'Emergency'] as const)
        const totalVotes = randomBetween(8, 12)

        // Generate attendance (1 member absent every 5 meetings)
        const attendance: Record<string, boolean> = {}
        const shouldHaveAbsence = meetingCount % 5 === 0
        const absentMember = shouldHaveAbsence ? randomChoice(members).id : null

        members.forEach(member => {
          attendance[member.id] = member.id !== absentMember
        })

        const meeting: Meeting = {
          id: `meeting-${formatDate(meetingDate)}`,
          date: formatDate(meetingDate),
          type: meetingType,
          title: `${meetingType} City Council Meeting`,
          agendaUrl: `https://www.santa-ana.org/documents/agendas/${year}/agenda-${formatDate(meetingDate)}.pdf`,
          minutesUrl: `https://www.santa-ana.org/documents/minutes/${year}/minutes-${formatDate(meetingDate)}.pdf`,
          videoUrl: Math.random() < 0.8 ? `https://youtube.com/watch?v=dQw4w9WgXcQ_${meetingCount}` : undefined,
          totalVotes,
          duration: randomBetween(90, 240), // 1.5 to 4 hours
          attendance
        }

        meetings.push(meeting)
      }
    }
  }

  return meetings.sort((a, b) => a.date.localeCompare(b.date))
}

function getFirstTuesday(year: number, month: number): number {
  const firstDay = new Date(year, month - 1, 1)
  const dayOfWeek = firstDay.getDay()
  // Tuesday is day 2, calculate days to add to get to first Tuesday
  const daysToAdd = dayOfWeek <= 2 ? 2 - dayOfWeek : 9 - dayOfWeek
  return 1 + daysToAdd
}

// Generate Votes
export function generateVotes(members: CouncilMember[], meetings: Meeting[]): Vote[] {
  const votes: Vote[] = []
  let voteCount = 0

  meetings.forEach(meeting => {
    for (let i = 0; i < meeting.totalVotes; i++) {
      voteCount++

      const category = randomChoice(Object.keys(VOTE_CATEGORIES))
      const subcategory = randomChoice(VOTE_CATEGORIES[category as keyof typeof VOTE_CATEGORIES])
      const agendaItem = `${randomBetween(1, 15)}.${String.fromCharCode(65 + i)}`

      // Generate vote outcome based on patterns
      const rand = Math.random()
      const outcome = rand < 0.7 ? 'Pass' : rand < 0.95 ? 'Fail' : randomChoice(['Tie', 'Continued'] as const)

      // Generate member votes based on political alignment and outcome
      const memberVotes: Record<string, any> = {}
      let ayes = 0, noes = 0, abstain = 0, absent = 0, recused = 0

      members.forEach(member => {
        const isAbsent = !meeting.attendance[member.id]
        const isRecused = Math.random() < 0.05 // 5% recusal rate

        if (isAbsent) {
          absent++
          memberVotes[member.id] = {
            position: 'Absent',
            memberId: member.id,
            memberName: member.name
          }
        } else if (isRecused) {
          recused++
          memberVotes[member.id] = {
            position: 'Recused',
            memberId: member.id,
            memberName: member.name,
            recusalReason: randomChoice(['Property Interest', 'Business Conflict', 'Family Connection'])
          }
        } else {
          // Generate realistic voting based on alignment and outcome
          const votePosition = generateMemberVote(member, category, outcome)
          if (votePosition === 'Aye') ayes++
          else if (votePosition === 'No') noes++
          else abstain++

          memberVotes[member.id] = {
            position: votePosition,
            memberId: member.id,
            memberName: member.name
          }
        }
      })

      const vote: Vote = {
        id: `vote-${voteCount.toString().padStart(4, '0')}`,
        meetingId: meeting.id,
        agendaItemNumber: agendaItem,
        title: generateVoteTitle(category, subcategory),
        description: generateVoteDescription(category, subcategory),
        outcome,
        date: meeting.date,
        tallyAyes: ayes,
        tallyNoes: noes,
        tallyAbstain: abstain,
        tallyAbsent: absent,
        tallyRecused: recused || undefined,
        memberVotes,
        motionText: Math.random() < 0.3 ? `Motion to approve ${subcategory.toLowerCase()} as presented` : undefined,
        mover: Math.random() < 0.7 ? randomChoice(members.filter(m => meeting.attendance[m.id])).name : undefined,
        seconder: Math.random() < 0.7 ? randomChoice(members.filter(m => meeting.attendance[m.id])).name : undefined,
        qualityScore: randomBetween(85, 100),
        category: `${category} - ${subcategory}`
      }

      votes.push(vote)
    }
  })

  return votes
}

function generateMemberVote(member: CouncilMember, category: string, outcome: string): 'Aye' | 'No' | 'Abstain' {
  // Base probability on political alignment
  let ayeProbability = 0.6

  // Adjust based on category and alignment
  if (member.politicalAlignment === 'Progressive') {
    if (category === 'Parks/Recreation' || category === 'Infrastructure') ayeProbability = 0.8
    if (category === 'Business/Economic') ayeProbability = 0.4
  } else if (member.politicalAlignment === 'Business') {
    if (category === 'Business/Economic' || category === 'Zoning/Development') ayeProbability = 0.8
    if (category === 'Parks/Recreation') ayeProbability = 0.4
  }

  // Adjust based on expected outcome (members tend to vote with majority)
  if (outcome === 'Pass') ayeProbability += 0.2
  else if (outcome === 'Fail') ayeProbability -= 0.2

  const rand = Math.random()
  if (rand < ayeProbability) return 'Aye'
  else if (rand < ayeProbability + 0.3) return 'No'
  else return 'Abstain'
}

function generateVoteTitle(category: string, subcategory: string): string {
  const templates = {
    'Budget': [
      `Approve ${subcategory} Budget Amendment`,
      `${subcategory} Funding Allocation`,
      `Budget Modification - ${subcategory}`
    ],
    'Zoning/Development': [
      `${subcategory} Project Approval`,
      `Zoning Change Request - ${subcategory}`,
      `Development Agreement - ${subcategory}`
    ],
    'Infrastructure': [
      `${subcategory} Improvement Project`,
      `Contract Award - ${subcategory}`,
      `${subcategory} Maintenance Agreement`
    ]
  }

  const categoryTemplates = templates[category as keyof typeof templates] || [
    `${subcategory} Approval`,
    `${subcategory} Policy Update`,
    `${subcategory} Contract Award`
  ]

  return randomChoice(categoryTemplates)
}

function generateVoteDescription(category: string, subcategory: string): string {
  return `Motion to approve ${subcategory.toLowerCase()} as recommended by staff and the ${category} committee. This item supports the city's strategic goals and has been reviewed for budgetary impact.`
}

// Generate Resolutions
export function generateResolutions(members: CouncilMember[], meetings: Meeting[], votes: Vote[]): Resolution[] {
  const resolutions: Resolution[] = []
  let resolutionCount = 0

  // Generate approximately 250-300 resolutions over 12 years
  const totalResolutions = randomBetween(250, 300)
  const resolutionsPerYear = Math.floor(totalResolutions / 13) // 2012-2024

  for (let year = 2012; year <= 2024; year++) {
    const yearMeetings = meetings.filter(m => m.date.startsWith(year.toString()))
    const yearResolutions = year === 2020 || year === 2021 ? resolutionsPerYear + 5 : resolutionsPerYear // More during COVID

    for (let i = 0; i < yearResolutions; i++) {
      resolutionCount++
      const meeting = randomChoice(yearMeetings)

      // Select category based on weights
      const categoryRand = Math.random()
      let category: keyof typeof RESOLUTION_CATEGORIES

      if (categoryRand < 0.4) category = 'Ceremonial'
      else if (categoryRand < 0.7) category = 'Policy'
      else if (categoryRand < 0.85) category = 'Commemorative'
      else if (categoryRand < 0.95) category = 'Emergency'
      else category = 'Administrative'

      const topic = randomChoice(RESOLUTION_CATEGORIES[category].topics)
      const sponsor = randomChoice(members)
      const cosponsors = Math.random() < 0.3 ? [randomChoice(members.filter(m => m.id !== sponsor.id)).id] : []

      // Link some resolutions to votes
      const relatedVote = Math.random() < 0.6 ? randomChoice(votes.filter(v => v.meetingId === meeting.id)) : null

      const resolution: Resolution = {
        id: `resolution-${year}-${(i + 1).toString().padStart(3, '0')}`,
        number: `Resolution ${year}-${(i + 1).toString().padStart(3, '0')}`,
        title: topic,
        category,
        description: `${category} resolution ${topic.toLowerCase()} presented to the Santa Ana City Council.`,
        fullText: generateResolutionText(topic, category, year),
        dateIntroduced: meeting.date,
        dateAdopted: Math.random() < 0.9 ? meeting.date : undefined, // 90% adoption rate
        status: Math.random() < 0.9 ? 'Adopted' : randomChoice(['Failed', 'Pending', 'Withdrawn']),
        sponsor: sponsor.id,
        cosponsors,
        meetingId: meeting.id,
        voteId: relatedVote?.id,
        links: {
          videoUrl: `https://youtube.com/watch?v=dQw4w9WgXcQ_res_${resolutionCount}`,
          documentUrl: `https://www.santa-ana.org/documents/resolutions/${year}/resolution-${year}-${(i + 1).toString().padStart(3, '0')}.pdf`,
          audioUrl: Math.random() < 0.5 ? `https://www.santa-ana.org/audio/resolution-${year}-${(i + 1).toString().padStart(3, '0')}.mp3` : undefined
        },
        tags: generateResolutionTags(topic, category),
        qualityScore: randomBetween(85, 100)
      }

      resolutions.push(resolution)

      // Update related vote if exists
      if (relatedVote) {
        relatedVote.relatedResolutionId = resolution.id
      }
    }
  }

  return resolutions.sort((a, b) => a.dateIntroduced.localeCompare(b.dateIntroduced))
}

function generateResolutionText(topic: string, category: string, year: number): string {
  const whereas = [
    'the City of Santa Ana is committed to the welfare and prosperity of its residents',
    `it is appropriate to ${category === 'Ceremonial' ? 'recognize' : 'address'} ${topic.toLowerCase()}`,
    'the City Council has a responsibility to represent the interests of the community'
  ]

  const resolved = category === 'Ceremonial'
    ? `the City Council hereby recognizes and honors ${topic.toLowerCase()}`
    : `the City Council supports and endorses ${topic.toLowerCase()} as outlined in this resolution`

  return `RESOLUTION NO. [NUMBER]

A RESOLUTION OF THE CITY COUNCIL OF THE CITY OF SANTA ANA
${topic.toUpperCase()}

WHEREAS, ${whereas[0]}; and

WHEREAS, ${whereas[1]}; and

WHEREAS, ${whereas[2]}; and

NOW, THEREFORE, BE IT RESOLVED by the City Council of the City of Santa Ana:

Section 1. ${resolved}.

Section 2. This resolution shall take effect immediately upon adoption.

PASSED AND ADOPTED this day of [MONTH], ${year}.`
}

function generateResolutionTags(topic: string, category: string): string[] {
  const baseTags = [category.toLowerCase()]

  if (topic.includes('Business')) baseTags.push('business', 'economic-development')
  if (topic.includes('Housing')) baseTags.push('housing', 'affordable-housing')
  if (topic.includes('Veterans')) baseTags.push('veterans', 'military')
  if (topic.includes('Environment') || topic.includes('Earth')) baseTags.push('environment', 'sustainability')
  if (topic.includes('Emergency')) baseTags.push('emergency', 'public-safety')
  if (topic.includes('Transportation')) baseTags.push('transportation', 'infrastructure')

  baseTags.push('community', 'city-council')

  return baseTags
}

// Main data generation function
export function generateAllFakeData() {
  console.log('🏛️ Generating Santa Ana CityVotes fake data...')

  const members = generateCouncilMembers()
  console.log(`✅ Generated ${members.length} council members`)

  const meetings = generateMeetings(members)
  console.log(`✅ Generated ${meetings.length} meetings`)

  const votes = generateVotes(members, meetings)
  console.log(`✅ Generated ${votes.length} votes`)

  const resolutions = generateResolutions(members, meetings, votes)
  console.log(`✅ Generated ${resolutions.length} resolutions`)

  // Generate analytics
  const analytics = generateAnalytics(members, votes, meetings, resolutions)
  console.log('✅ Generated analytics data')

  return {
    councilMembers: members,
    meetings,
    votes,
    resolutions,
    analytics
  }
}

function generateAnalytics(members: CouncilMember[], votes: Vote[], meetings: Meeting[], resolutions: Resolution[]) {
  const totalVotes = votes.length
  const totalMeetings = meetings.length
  const totalResolutions = resolutions.length

  // Vote outcome distribution
  const outcomes = votes.reduce((acc, vote) => {
    acc[vote.outcome] = (acc[vote.outcome] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // Member voting patterns
  const memberStats = members.map(member => {
    const memberVotes = votes.filter(vote => vote.memberVotes[member.id])
    const positions = memberVotes.map(vote => vote.memberVotes[member.id].position)

    return {
      memberId: member.id,
      memberName: member.name,
      totalVotes: memberVotes.length,
      ayeVotes: positions.filter(p => p === 'Aye').length,
      noVotes: positions.filter(p => p === 'No').length,
      abstainVotes: positions.filter(p => p === 'Abstain').length,
      absentVotes: positions.filter(p => p === 'Absent').length,
      recusedVotes: positions.filter(p => p === 'Recused').length,
      attendanceRate: Math.round((positions.filter(p => p !== 'Absent').length / memberVotes.length) * 100)
    }
  })

  // Category breakdown
  const categoryBreakdown = votes.reduce((acc, vote) => {
    const category = vote.category.split(' - ')[0]
    acc[category] = (acc[category] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return {
    summary: {
      totalVotes,
      totalMeetings,
      totalResolutions,
      totalMembers: members.length,
      timespan: '2012-2024'
    },
    outcomes,
    memberStats,
    categoryBreakdown,
    resolutionsByCategory: resolutions.reduce((acc, res) => {
      acc[res.category] = (acc[res.category] || 0) + 1
      return acc
    }, {} as Record<string, number>)
  }
}