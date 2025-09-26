/**
 * Enhanced Fake Data Generation with Cartoon Villain Council Members
 * Combines the comprehensive data generation with fun villain personas
 */

import { CouncilMember, Meeting, Vote, Resolution, generateAllFakeData } from './fake-data'
import { CARTOON_VILLAIN_COUNCIL, getVillainByMemberId, generateVillainBiography } from './cartoon-villains'

export interface EnhancedCouncilMember extends CouncilMember {
  villainPersona?: {
    villainName: string
    villainType: string
    evilPlan: string
    weakness: string
    catchphrase: string
    biography: {
      villainOrigin: string
      secretIdentity: string
      allies: string
      nemesis: string
      headquarters: string
      powers: string[]
    }
  }
}

// Generate enhanced data with cartoon villain personalities
export function generateEnhancedFakeData() {
  console.log('🦹‍♀️ Generating Santa Ana CityVotes data with cartoon villain council members...')

  // Generate base data
  const baseData = generateAllFakeData()

  // Enhance council members with villain personas
  const enhancedMembers: EnhancedCouncilMember[] = baseData.councilMembers.map(member => {
    const villain = getVillainByMemberId(member.id)

    if (villain) {
      const villainBio = generateVillainBiography(villain)

      return {
        ...member,
        name: villain.realName, // Use the villain's "real" name
        politicalAlignment: villain.politicalAlignment,
        biography: {
          ...member.biography,
          politicalBackground: `${member.biography.politicalBackground} Known in some circles as "${villain.villainName}" for their ${villain.villainType.toLowerCase()} approach to governance.`
        },
        villainPersona: {
          villainName: villain.villainName,
          villainType: villain.villainType,
          evilPlan: villain.evilPlan,
          weakness: villain.weakness,
          catchphrase: villain.catchphrase,
          biography: villainBio
        }
      }
    }

    return member
  })

  // Update votes to include some villain-themed vote titles
  const enhancedVotes = baseData.votes.map(vote => {
    // Occasionally add villain-themed humor to vote titles
    if (Math.random() < 0.1) { // 10% of votes get villain treatment
      const moverMember = enhancedMembers.find(m => m.name === vote.mover)
      if (moverMember?.villainPersona) {
        vote.title = `${vote.title} (Proposed by ${moverMember.villainPersona.villainName})`
      }
    }
    return vote
  })

  // Update resolutions with villain sponsors
  const enhancedResolutions = baseData.resolutions.map(resolution => {
    const sponsorMember = enhancedMembers.find(m => m.id === resolution.sponsor)
    if (sponsorMember?.villainPersona && Math.random() < 0.15) { // 15% get villain treatment
      resolution.description = `${resolution.description} Sponsored by ${sponsorMember.villainPersona.villainName}.`
    }
    return resolution
  })

  console.log('🦹‍♂️ Enhanced data with cartoon villain personas!')

  return {
    councilMembers: enhancedMembers,
    meetings: baseData.meetings,
    votes: enhancedVotes,
    resolutions: enhancedResolutions,
    analytics: baseData.analytics,
    villainProfiles: CARTOON_VILLAIN_COUNCIL
  }
}

// Export static JSON files
export async function exportEnhancedDataToJSON() {
  const data = generateEnhancedFakeData()

  const fs = await import('fs/promises')
  const path = await import('path')

  const dataDir = path.join(process.cwd(), 'public', 'data')

  // Ensure directory exists
  try {
    await fs.mkdir(dataDir, { recursive: true })
  } catch (error) {
    // Directory already exists
  }

  // Write individual JSON files
  await fs.writeFile(
    path.join(dataDir, 'council-members.json'),
    JSON.stringify(data.councilMembers, null, 2)
  )

  await fs.writeFile(
    path.join(dataDir, 'meetings.json'),
    JSON.stringify(data.meetings, null, 2)
  )

  await fs.writeFile(
    path.join(dataDir, 'votes.json'),
    JSON.stringify(data.votes, null, 2)
  )

  await fs.writeFile(
    path.join(dataDir, 'resolutions.json'),
    JSON.stringify(data.resolutions, null, 2)
  )

  await fs.writeFile(
    path.join(dataDir, 'analytics.json'),
    JSON.stringify(data.analytics, null, 2)
  )

  await fs.writeFile(
    path.join(dataDir, 'villain-profiles.json'),
    JSON.stringify(data.villainProfiles, null, 2)
  )

  // Create a combined data file for easy import
  await fs.writeFile(
    path.join(dataDir, 'all-data.json'),
    JSON.stringify(data, null, 2)
  )

  console.log('💾 All enhanced data exported to /public/data/')

  return data
}

// Generate sample data for testing
export function generateSampleData() {
  return {
    sampleMember: {
      id: 'mayor',
      name: 'Dr. Budget Buster (María Elena García)',
      role: 'Mayor',
      villainPersona: {
        villainName: 'Dr. Budget Buster',
        evilPlan: 'To create the most efficient city government through scientific precision',
        catchphrase: 'My calculations are PERFECT! *adjusts lab goggles*'
      }
    },
    sampleVote: {
      id: 'vote-0001',
      title: 'Budget Amendment - Municipal Laboratory Equipment (Proposed by Dr. Budget Buster)',
      outcome: 'Pass',
      tallyAyes: 6,
      tallyNoes: 1
    },
    sampleResolution: {
      number: 'Resolution 2024-001',
      title: 'Recognizing National Science Week',
      description: 'Ceremonial resolution recognizing national science week. Sponsored by Dr. Budget Buster.'
    }
  }
}