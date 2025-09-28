/**
 * Santa Ana CityVotes POC - Fake Data Generation
 * Phase 2A: Enhanced data for individual pages
 *
 * Generates comprehensive fake data for demonstration purposes
 */

import { Vote, Meeting, CouncilMember, VillainProfile } from './types'

// Villain Council Members Data
export const villainCouncilMembers: CouncilMember[] = [
  {
    id: 'mayor-budget-buster',
    name: 'Dr. Budget Buster',
    role: 'Mayor',
    termStart: '2020-01-01',
    termEnd: '2024-12-31',
    termNumber: 2,
    active: true,
    photoUrl: '/images/villains/budget-buster.jpg',
    biography: {
      birthDate: '1975-03-15',
      education: ['PhD Economics, Evil University', 'MBA Finance, Villain Business School'],
      career: ['Municipal Budget Director', 'Financial Consultant', 'Evil Economist'],
      communityInvolvement: ['Chamber of Villains', 'Economic Development Authority'],
      politicalBackground: 'Progressive with a focus on expensive infrastructure projects',
      personalLife: 'Enjoys calculating compound interest and designing unnecessarily complex budget spreadsheets'
    },
    contactInfo: {
      email: 'mayor@santaana.gov',
      phone: '(714) 555-0101',
      officeAddress: '20 Civic Center Plaza, Santa Ana, CA 92701'
    },
    committees: {
      chair: ['Budget & Finance', 'Economic Development'],
      member: ['Executive Committee']
    },
    politicalAlignment: 'Progressive',
    socialMedia: {
      twitter: '@DrBudgetBuster',
      website: 'santaana.gov/mayor'
    },
    villainPersona: {
      id: 'budget-buster-persona',
      villainName: 'Dr. Budget Buster',
      realName: 'Dr. Budget Buster',
      role: 'Mayor',
      villainType: 'Financial Mastermind',
      evilPlan: 'Create unnecessarily expensive municipal projects to drain the city treasury',
      weakness: 'Cannot resist a good spreadsheet',
      catchphrase: 'My calculations are PERFECT! *adjusts lab goggles*',
      imagePrompt: 'A mayor in a lab coat with oversized calculator goggles and budget spreadsheets',
      backgroundColor: '#7c3aed',
      politicalAlignment: 'Progressive'
    }
  },
  {
    id: 'district1-zoning-zealot',
    name: 'The Zoning Zealot',
    role: 'Council Member',
    district: 1,
    termStart: '2018-01-01',
    termEnd: '2026-12-31',
    termNumber: 2,
    active: true,
    photoUrl: '/images/villains/zoning-zealot.jpg',
    biography: {
      birthDate: '1970-08-22',
      education: ['BS Urban Planning, State University', 'Certificate in Evil Architecture'],
      career: ['City Planner', 'Development Consultant', 'Zoning Administrator'],
      communityInvolvement: ['Planning Commission', 'Development Review Board'],
      politicalBackground: 'Business-friendly with focus on development projects',
      personalLife: 'Obsessed with lot coverage ratios and setback requirements'
    },
    contactInfo: {
      email: 'district1@santaana.gov',
      phone: '(714) 555-0102',
      officeAddress: '20 Civic Center Plaza, Santa Ana, CA 92701'
    },
    committees: {
      chair: ['Planning & Zoning'],
      member: ['Development Review', 'Transportation']
    },
    politicalAlignment: 'Business',
    socialMedia: {
      twitter: '@ZoningZealot'
    },
    villainPersona: {
      id: 'zoning-zealot-persona',
      villainName: 'The Zoning Zealot',
      realName: 'The Zoning Zealot',
      role: 'Council Member',
      district: 1,
      villainType: 'Bureaucratic Overlord',
      evilPlan: 'Regulate everything with impossibly complex zoning codes',
      weakness: 'Becomes paralyzed when faced with non-standard lot dimensions',
      catchphrase: 'That\'s not according to section 12.3.4!',
      imagePrompt: 'A council member with blueprints and measuring tools, surrounded by zoning maps',
      backgroundColor: '#dc2626',
      politicalAlignment: 'Business'
    }
  },
  {
    id: 'district2-tax-tornado',
    name: 'Tax Tornado',
    role: 'Council Member',
    district: 2,
    termStart: '2019-01-01',
    termEnd: '2027-12-31',
    termNumber: 2,
    active: true,
    photoUrl: '/images/villains/tax-tornado.jpg',
    biography: {
      birthDate: '1968-11-30',
      education: ['JD Tax Law, Legal University', 'CPA Certification'],
      career: ['Tax Attorney', 'Revenue Consultant', 'Municipal Finance Director'],
      communityInvolvement: ['Taxpayers Association', 'Municipal Finance Officers'],
      politicalBackground: 'Moderate with expertise in revenue generation',
      personalLife: 'Enjoys finding new ways to calculate taxes and fees'
    },
    contactInfo: {
      email: 'district2@santaana.gov',
      phone: '(714) 555-0103',
      officeAddress: '20 Civic Center Plaza, Santa Ana, CA 92701'
    },
    committees: {
      chair: ['Revenue & Taxation'],
      member: ['Budget & Finance', 'Audit Committee']
    },
    politicalAlignment: 'Moderate',
    socialMedia: {
      twitter: '@TaxTornado'
    },
    villainPersona: {
      id: 'tax-tornado-persona',
      villainName: 'Tax Tornado',
      realName: 'Tax Tornado',
      role: 'Council Member',
      district: 2,
      villainType: 'Revenue Enhancement Specialist',
      evilPlan: 'Create an endless maze of taxes, fees, and assessments',
      weakness: 'Gets dizzy when spinning through tax codes too quickly',
      catchphrase: 'There\'s always room for another fee!',
      imagePrompt: 'A council member spinning in a whirlwind of tax forms and calculators',
      backgroundColor: '#059669',
      politicalAlignment: 'Moderate'
    }
  }
]

// Sample Vote Data
export const sampleVotes: Vote[] = [
  {
    id: 'vote-2024-089',
    meetingId: 'meeting-2024-12-15',
    agendaItemNumber: '7.3',
    title: 'Resolution 2024-089: Approve $47M Villain Lair Renovation',
    description: 'Dr. Budget Buster\'s proposal to renovate city hall with secret tunnels, a moat, and a giant laser installation for "enhanced security measures".',
    outcome: 'Fail',
    date: '2024-12-15',
    tallyAyes: 3,
    tallyNoes: 4,
    tallyAbstain: 0,
    tallyAbsent: 0,
    memberVotes: {
      'mayor-budget-buster': {
        position: 'Aye',
        memberId: 'mayor-budget-buster',
        memberName: 'Dr. Budget Buster'
      },
      'district1-zoning-zealot': {
        position: 'Aye',
        memberId: 'district1-zoning-zealot',
        memberName: 'The Zoning Zealot'
      },
      'district2-tax-tornado': {
        position: 'No',
        memberId: 'district2-tax-tornado',
        memberName: 'Tax Tornado'
      }
    },
    motionText: 'Motion to approve the comprehensive renovation of City Hall including but not limited to: underground tunnel system, perimeter moat with drawbridge, rooftop laser array, and executive volcano lair.',
    mover: 'Dr. Budget Buster',
    seconder: 'The Zoning Zealot',
    qualityScore: 8.5,
    category: 'Infrastructure'
  },
  {
    id: 'vote-2024-156',
    meetingId: 'meeting-2024-12-03',
    agendaItemNumber: '4.1',
    title: 'Ordinance 2024-156: Mandatory Evil Laugh Training for Staff',
    description: 'Comprehensive training program for all city employees to improve theatrical performance and public presentation skills through professional evil laugh instruction.',
    outcome: 'Pass',
    date: '2024-12-03',
    tallyAyes: 5,
    tallyNoes: 2,
    tallyAbstain: 0,
    tallyAbsent: 0,
    memberVotes: {
      'mayor-budget-buster': {
        position: 'Aye',
        memberId: 'mayor-budget-buster',
        memberName: 'Dr. Budget Buster'
      },
      'district1-zoning-zealot': {
        position: 'Aye',
        memberId: 'district1-zoning-zealot',
        memberName: 'The Zoning Zealot'
      },
      'district2-tax-tornado': {
        position: 'No',
        memberId: 'district2-tax-tornado',
        memberName: 'Tax Tornado'
      }
    },
    motionText: 'Motion to establish mandatory evil laugh training for all city employees with quarterly assessments and annual evil laugh certification requirements.',
    mover: 'The Spin Doctor',
    seconder: 'Captain Controversy',
    qualityScore: 9.2,
    category: 'Human Resources'
  },
  {
    id: 'vote-2024-134',
    meetingId: 'meeting-2024-11-18',
    agendaItemNumber: '5.7',
    title: 'Resolution 2024-134: Install Giant Laser on City Hall',
    description: 'Captain Controversy\'s proposal for "enhanced security measures" including a giant laser array mounted on the city hall roof for "deterrent purposes".',
    outcome: 'Continued',
    date: '2024-11-18',
    tallyAyes: 0,
    tallyNoes: 0,
    tallyAbstain: 0,
    tallyAbsent: 0,
    memberVotes: {},
    motionText: 'Motion to table pending further review by the Public Safety Committee regarding laser safety protocols and neighbor notification requirements.',
    mover: 'Bureaucrat Supreme',
    seconder: 'Tax Tornado',
    qualityScore: 7.8,
    category: 'Public Safety'
  }
]

// Sample Meeting Data
export const sampleMeetings: Meeting[] = [
  {
    id: 'meeting-2024-12-15',
    date: '2024-12-15T19:00:00Z',
    type: 'Regular',
    title: 'Regular City Council Meeting - December 15, 2024',
    agendaUrl: '/documents/agenda-2024-12-15.pdf',
    minutesUrl: '/documents/minutes-2024-12-15.pdf',
    videoUrl: '/videos/meeting-2024-12-15.mp4',
    totalVotes: 27,
    duration: 263, // 4 hours 23 minutes
    attendance: {
      'mayor-budget-buster': true,
      'district1-zoning-zealot': true,
      'district2-tax-tornado': true
    }
  },
  {
    id: 'meeting-2024-12-03',
    date: '2024-12-03T06:30:00Z',
    type: 'Emergency',
    title: 'Emergency Session - AI Filing System Crisis',
    agendaUrl: '/documents/agenda-2024-12-03.pdf',
    minutesUrl: '/documents/minutes-2024-12-03.pdf',
    totalVotes: 8,
    duration: 107, // 1 hour 47 minutes
    attendance: {
      'mayor-budget-buster': true,
      'district1-zoning-zealot': true,
      'district2-tax-tornado': true
    }
  },
  {
    id: 'meeting-2024-11-18',
    date: '2024-11-18T14:00:00Z',
    type: 'Special',
    title: 'Special Session - The Great Zoning Wars of 2024',
    agendaUrl: '/documents/agenda-2024-11-18.pdf',
    minutesUrl: '/documents/minutes-2024-11-18.pdf',
    videoUrl: '/videos/meeting-2024-11-18.mp4',
    totalVotes: 41,
    duration: 372, // 6 hours 12 minutes
    attendance: {
      'mayor-budget-buster': true,
      'district1-zoning-zealot': true,
      'district2-tax-tornado': false // fell asleep
    }
  }
]

// Helper functions for generating more fake data
export function generateMoreVotes(count: number): Vote[] {
  const votes: Vote[] = []
  const categories = ['Infrastructure', 'Budget', 'Zoning', 'Public Safety', 'Human Resources', 'Parks & Recreation']
  const outcomes: Array<'Pass' | 'Fail' | 'Tie' | 'Continued'> = ['Pass', 'Fail', 'Tie', 'Continued']

  for (let i = 0; i < count; i++) {
    const outcome = outcomes[Math.floor(Math.random() * outcomes.length)]
    const ayes = Math.floor(Math.random() * 7)
    const noes = outcome === 'Pass' ? Math.floor(Math.random() * ayes) : Math.ceil(Math.random() * 7)

    votes.push({
      id: `vote-generated-${i}`,
      meetingId: `meeting-generated-${Math.floor(i / 10)}`,
      agendaItemNumber: `${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 10)}`,
      title: `Generated Resolution ${2024 - Math.floor(i / 50)}-${String(i).padStart(3, '0')}: Villain Scheme #${i}`,
      description: `This is a generated description for testing purposes. Vote ${i} represents a typical villain council decision.`,
      outcome,
      date: new Date(2024 - Math.floor(i / 50), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28)).toISOString(),
      tallyAyes: ayes,
      tallyNoes: noes,
      tallyAbstain: Math.floor(Math.random() * 2),
      tallyAbsent: Math.floor(Math.random() * 2),
      memberVotes: {},
      qualityScore: Math.random() * 10,
      category: categories[Math.floor(Math.random() * categories.length)]
    })
  }

  return votes
}

export function getAllVotes(): Vote[] {
  return [...sampleVotes, ...generateMoreVotes(50)]
}

export function getAllMeetings(): Meeting[] {
  return sampleMeetings
}

export function getAllCouncilMembers(): CouncilMember[] {
  return villainCouncilMembers
}