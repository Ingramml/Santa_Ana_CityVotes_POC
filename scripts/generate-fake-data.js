#!/usr/bin/env node

/**
 * Generate all fake data for Santa Ana CityVotes POC
 * Run with: node scripts/generate-fake-data.js
 */

const fs = require('fs').promises;
const path = require('path');

// Since we can't directly import TypeScript, we'll recreate the essential data generation logic
// This is a simplified version for immediate JSON generation

function randomChoice(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatDate(date) {
  return date.toISOString().split('T')[0];
}

const CARTOON_VILLAIN_COUNCIL = [
  {
    id: 'mayor',
    villainName: 'Dr. Budget Buster',
    realName: 'María Elena García',
    role: 'Mayor',
    villainType: 'Mad Scientist Mayor',
    evilPlan: 'To create the most efficient city government through scientific precision',
    weakness: 'Cannot resist explaining complex budget theories',
    catchphrase: 'My calculations are PERFECT! *adjusts lab goggles*',
    politicalAlignment: 'Moderate'
  },
  {
    id: 'council-member-district-1',
    villainName: 'The Zoning Zealot',
    realName: 'José Antonio Ruiz',
    role: 'Mayor Pro Tem',
    district: 1,
    villainType: 'Bureaucratic Overlord',
    evilPlan: 'To control Santa Ana through perfectly organized zoning laws',
    weakness: 'Gets overwhelmed when property lines are off',
    catchphrase: 'That\'s not according to section 12.3.4!',
    politicalAlignment: 'Business'
  },
  {
    id: 'council-member-district-2',
    villainName: 'Captain Green Space',
    realName: 'Ana Isabel Morales',
    role: 'Council Member',
    district: 2,
    villainType: 'Eco-Warrior',
    evilPlan: 'To turn all of Santa Ana into one giant community garden',
    weakness: 'Stops to rescue insects and plants',
    catchphrase: 'Think of the trees! And the bees!',
    politicalAlignment: 'Progressive'
  },
  {
    id: 'council-member-district-3',
    villainName: 'The Budget Baron',
    realName: 'Carlos Eduardo Hernández',
    role: 'Council Member',
    district: 3,
    villainType: 'Financial Mastermind',
    evilPlan: 'To optimize every city expense down to the penny',
    weakness: 'Cannot make decisions without pie charts',
    catchphrase: 'But what about the ROI?',
    politicalAlignment: 'Business'
  },
  {
    id: 'council-member-district-4',
    villainName: 'Professor Parking',
    realName: 'Rosa María Vásquez',
    role: 'Council Member',
    district: 4,
    villainType: 'Transportation Tyrant',
    evilPlan: 'To solve all problems through perfect parking management',
    weakness: 'Gets lost in traffic flow diagrams',
    catchphrase: 'More bike lanes and parking meters!',
    politicalAlignment: 'Progressive'
  },
  {
    id: 'council-member-district-5',
    villainName: 'The Safety Sergeant',
    realName: 'Miguel Ángel Jiménez',
    role: 'Council Member',
    district: 5,
    villainType: 'Security Specialist',
    evilPlan: 'To make Santa Ana the safest city through high-tech surveillance',
    weakness: 'Has evacuation plans for impossible scenarios',
    catchphrase: 'Safety first! Safety second! Safety always!',
    politicalAlignment: 'Moderate'
  },
  {
    id: 'council-member-district-6',
    villainName: 'The Recreation Ruler',
    realName: 'Carmen Teresa López',
    role: 'Council Member',
    district: 6,
    villainType: 'Fun Overlord',
    evilPlan: 'To organize Santa Ana into the most fun city ever',
    weakness: 'Cannot stop organizing activities',
    catchphrase: 'More festivals! And parades!',
    politicalAlignment: 'Progressive'
  }
];

function generateCouncilMembers() {
  return CARTOON_VILLAIN_COUNCIL.map(villain => ({
    id: villain.id,
    name: villain.realName,
    role: villain.role,
    district: villain.district,
    termStart: '2020-12-07',
    termEnd: '2024-12-07',
    termNumber: 2,
    active: true,
    photoUrl: `/images/council/${villain.id === 'mayor' ? 'mayor' : `district-${villain.district}`}-headshot.jpg`,
    biography: {
      birthDate: `19${randomBetween(65, 85)}-08-15`,
      education: ['Santa Ana College', 'Cal State Fullerton - Public Administration'],
      career: [
        'Community Organizer (5 years)',
        'Local Business Owner (8 years)',
        'Planning Commissioner (3 years)'
      ],
      communityInvolvement: [
        'Chamber of Commerce Member',
        'Volunteer Coach',
        'Neighborhood Association'
      ],
      politicalBackground: `Known as "${villain.villainName}" for their ${villain.villainType.toLowerCase()} approach to city governance.`,
      personalLife: 'Dedicated public servant with a passion for community improvement.'
    },
    contactInfo: {
      email: villain.id === 'mayor' ? 'mayor@santa-ana.org' : `district${villain.district}@santa-ana.org`,
      phone: villain.id === 'mayor' ? '(714) 647-5400' : `(714) 647-540${villain.district}`,
      officeAddress: '20 Civic Center Plaza, Santa Ana, CA 92701'
    },
    committees: {
      chair: villain.politicalAlignment === 'Progressive' ? ['Parks & Recreation'] : ['Budget & Finance'],
      member: ['Planning', 'Transportation']
    },
    politicalAlignment: villain.politicalAlignment,
    socialMedia: {
      twitter: `@SA${villain.id === 'mayor' ? 'Mayor' : `D${villain.district}`}`,
      website: `www.santa-ana.org/${villain.id}`
    },
    villainPersona: {
      villainName: villain.villainName,
      villainType: villain.villainType,
      evilPlan: villain.evilPlan,
      weakness: villain.weakness,
      catchphrase: villain.catchphrase
    }
  }));
}

function generateMeetings() {
  const meetings = [];
  let meetingCount = 0;

  for (let year = 2012; year <= 2024; year++) {
    for (let month = 1; month <= 12; month++) {
      const meetingsThisMonth = month === 12 ? 2 : 4;

      for (let i = 1; i <= meetingsThisMonth; i++) {
        meetingCount++;
        const day = i <= 2 ? (8 + (i-1) * 14) : randomBetween(1, 28);
        const date = new Date(year, month - 1, day);

        meetings.push({
          id: `meeting-${formatDate(date)}`,
          date: formatDate(date),
          type: i <= 2 ? 'Regular' : randomChoice(['Special', 'Emergency']),
          title: 'City Council Meeting',
          agendaUrl: `https://www.santa-ana.org/documents/agendas/${year}/agenda-${formatDate(date)}.pdf`,
          minutesUrl: `https://www.santa-ana.org/documents/minutes/${year}/minutes-${formatDate(date)}.pdf`,
          videoUrl: `https://youtube.com/watch?v=dQw4w9WgXcQ_${meetingCount}`,
          totalVotes: randomBetween(8, 12),
          duration: randomBetween(90, 240)
        });
      }
    }
  }

  return meetings.sort((a, b) => a.date.localeCompare(b.date));
}

function generateVotes(members, meetings) {
  const votes = [];
  let voteCount = 0;

  const categories = [
    'Budget - Personnel',
    'Budget - Capital',
    'Zoning - Residential',
    'Zoning - Commercial',
    'Infrastructure - Streets',
    'Infrastructure - Water',
    'Public Safety - Police',
    'Public Safety - Fire',
    'Parks - Facilities',
    'Parks - Programs',
    'Business - Licenses',
    'Business - Development',
    'Administrative - Personnel',
    'Administrative - Contracts'
  ];

  meetings.forEach(meeting => {
    for (let i = 0; i < meeting.totalVotes; i++) {
      voteCount++;
      const category = randomChoice(categories);
      const outcome = Math.random() < 0.7 ? 'Pass' : Math.random() < 0.9 ? 'Fail' : 'Tie';

      const memberVotes = {};
      let ayes = 0, noes = 0, abstain = 0, absent = 0;

      members.forEach(member => {
        const isAbsent = Math.random() < 0.12; // 12% absence rate

        if (isAbsent) {
          absent++;
          memberVotes[member.id] = {
            position: 'Absent',
            memberId: member.id,
            memberName: member.name
          };
        } else {
          const position = outcome === 'Pass' && Math.random() < 0.8 ? 'Aye' :
                          outcome === 'Fail' && Math.random() < 0.8 ? 'No' :
                          Math.random() < 0.8 ? 'Aye' : 'No';

          if (position === 'Aye') ayes++;
          else noes++;

          memberVotes[member.id] = {
            position,
            memberId: member.id,
            memberName: member.name
          };
        }
      });

      // Add villain flair to some votes
      let title = `${category} Approval`;
      if (Math.random() < 0.1) {
        const randomMember = randomChoice(members);
        title += ` (Proposed by ${randomMember.villainPersona.villainName})`;
      }

      votes.push({
        id: `vote-${voteCount.toString().padStart(4, '0')}`,
        meetingId: meeting.id,
        agendaItemNumber: `${randomBetween(1, 15)}.${String.fromCharCode(65 + i)}`,
        title,
        description: `Motion to approve ${category.toLowerCase()} as recommended by staff.`,
        outcome,
        date: meeting.date,
        tallyAyes: ayes,
        tallyNoes: noes,
        tallyAbstain: abstain,
        tallyAbsent: absent,
        memberVotes,
        qualityScore: randomBetween(85, 100),
        category
      });
    }
  });

  return votes;
}

function generateResolutions(members, meetings) {
  const resolutions = [];
  let resolutionCount = 0;

  const resolutionTypes = [
    { category: 'Ceremonial', topics: ['Recognizing Small Business Week', 'Honoring Veterans Day', 'Earth Day Proclamation'] },
    { category: 'Policy', topics: ['Supporting Housing Legislation', 'Climate Action Goals', 'Transportation Coordination'] },
    { category: 'Commemorative', topics: ['Memorial Resolution', 'Anniversary Celebration', 'Community Recognition'] },
    { category: 'Emergency', topics: ['Emergency Declaration', 'Disaster Response', 'Public Health Emergency'] },
    { category: 'Administrative', topics: ['Committee Changes', 'Policy Updates', 'Procedure Modifications'] }
  ];

  meetings.forEach((meeting, meetingIndex) => {
    if (meetingIndex % 3 === 0) { // Every 3rd meeting has a resolution
      resolutionCount++;
      const resType = randomChoice(resolutionTypes);
      const topic = randomChoice(resType.topics);
      const sponsor = randomChoice(members);

      let description = `${resType.category} resolution ${topic.toLowerCase()}.`;
      if (Math.random() < 0.15) {
        description += ` Sponsored by ${sponsor.villainPersona.villainName}.`;
      }

      resolutions.push({
        id: `resolution-${meeting.date.substring(0, 4)}-${resolutionCount.toString().padStart(3, '0')}`,
        number: `Resolution ${meeting.date.substring(0, 4)}-${resolutionCount.toString().padStart(3, '0')}`,
        title: topic,
        category: resType.category,
        description,
        fullText: `RESOLUTION NO. [NUMBER]\n\nA RESOLUTION OF THE CITY COUNCIL OF THE CITY OF SANTA ANA\n${topic.toUpperCase()}\n\nWHEREAS, the City Council finds it appropriate to ${topic.toLowerCase()}...\n\nNOW, THEREFORE, BE IT RESOLVED...`,
        dateIntroduced: meeting.date,
        dateAdopted: Math.random() < 0.9 ? meeting.date : undefined,
        status: Math.random() < 0.9 ? 'Adopted' : 'Failed',
        sponsor: sponsor.id,
        cosponsors: [],
        meetingId: meeting.id,
        links: {
          videoUrl: `https://youtube.com/watch?v=dQw4w9WgXcQ_res_${resolutionCount}`,
          documentUrl: `https://www.santa-ana.org/documents/resolutions/${meeting.date.substring(0, 4)}/resolution-${meeting.date.substring(0, 4)}-${resolutionCount.toString().padStart(3, '0')}.pdf`
        },
        tags: [resType.category.toLowerCase(), 'city-council'],
        qualityScore: randomBetween(85, 100)
      });
    }
  });

  return resolutions;
}

function generateAnalytics(members, votes, meetings, resolutions) {
  const outcomes = votes.reduce((acc, vote) => {
    acc[vote.outcome] = (acc[vote.outcome] || 0) + 1;
    return acc;
  }, {});

  const memberStats = members.map(member => {
    const memberVotes = votes.filter(vote => vote.memberVotes[member.id]);
    const positions = memberVotes.map(vote => vote.memberVotes[member.id].position);

    return {
      memberId: member.id,
      memberName: member.name,
      villainName: member.villainPersona.villainName,
      totalVotes: memberVotes.length,
      ayeVotes: positions.filter(p => p === 'Aye').length,
      noVotes: positions.filter(p => p === 'No').length,
      absentVotes: positions.filter(p => p === 'Absent').length,
      attendanceRate: Math.round((positions.filter(p => p !== 'Absent').length / memberVotes.length) * 100)
    };
  });

  return {
    summary: {
      totalVotes: votes.length,
      totalMeetings: meetings.length,
      totalResolutions: resolutions.length,
      totalMembers: members.length,
      timespan: '2012-2024'
    },
    outcomes,
    memberStats,
    villainCouncil: true
  };
}

async function generateAllData() {
  console.log('🦹‍♀️ Generating Santa Ana CityVotes fake data with cartoon villains...');

  const members = generateCouncilMembers();
  console.log(`✅ Generated ${members.length} cartoon villain council members`);

  const meetings = generateMeetings();
  console.log(`✅ Generated ${meetings.length} meetings (2012-2024)`);

  const votes = generateVotes(members, meetings);
  console.log(`✅ Generated ${votes.length} votes with villain flair`);

  const resolutions = generateResolutions(members, meetings);
  console.log(`✅ Generated ${resolutions.length} resolutions`);

  const analytics = generateAnalytics(members, votes, meetings, resolutions);
  console.log('✅ Generated analytics data');

  // Ensure data directory exists
  const dataDir = path.join(__dirname, '..', 'public', 'data');
  try {
    await fs.mkdir(dataDir, { recursive: true });
  } catch (error) {
    // Directory exists
  }

  // Write all data files
  const files = [
    ['council-members.json', members],
    ['meetings.json', meetings],
    ['votes.json', votes],
    ['resolutions.json', resolutions],
    ['analytics.json', analytics],
    ['villain-profiles.json', CARTOON_VILLAIN_COUNCIL],
    ['all-data.json', { members, meetings, votes, resolutions, analytics, villains: CARTOON_VILLAIN_COUNCIL }]
  ];

  for (const [filename, data] of files) {
    await fs.writeFile(
      path.join(dataDir, filename),
      JSON.stringify(data, null, 2)
    );
    console.log(`💾 Created ${filename}`);
  }

  console.log('\n🎉 All fake data generated successfully!');
  console.log('\nCartoon Villain Council Members:');
  CARTOON_VILLAIN_COUNCIL.forEach(villain => {
    console.log(`  🦹‍♀️ ${villain.villainName} (${villain.realName}) - ${villain.role}`);
  });

  return { members, meetings, votes, resolutions, analytics };
}

// Run the generator
generateAllData().catch(console.error);