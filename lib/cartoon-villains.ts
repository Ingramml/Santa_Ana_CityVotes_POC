/**
 * Cartoon Villain Council Members for Santa Ana CityVotes POC
 * Fun themed council member profiles with villain personas
 */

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

export const CARTOON_VILLAIN_COUNCIL: VillainProfile[] = [
  {
    id: 'mayor',
    villainName: 'Dr. Budget Buster',
    realName: 'María Elena García',
    role: 'Mayor',
    villainType: 'Mad Scientist Mayor',
    evilPlan: 'To create the most efficient city government through scientific precision and elaborate budget formulas',
    weakness: 'Cannot resist explaining her complex budget theories in great detail',
    catchphrase: 'My calculations are PERFECT! *adjusts lab goggles*',
    imagePrompt: 'Cartoon female scientist with lab coat, safety goggles, holding a clipboard with budget charts, mayor\'s sash, friendly but obsessive expression, bright laboratory background',
    backgroundColor: '#4F46E5',
    politicalAlignment: 'Moderate'
  },
  {
    id: 'council-member-district-1',
    villainName: 'The Zoning Zealot',
    realName: 'José Antonio Ruiz',
    role: 'Mayor Pro Tem',
    district: 1,
    villainType: 'Bureaucratic Overlord',
    evilPlan: 'To control every inch of Santa Ana through perfectly organized zoning laws and color-coded maps',
    weakness: 'Gets overwhelmed when property lines are slightly off',
    catchphrase: 'That\'s not according to section 12.3.4 of the zoning code!',
    imagePrompt: 'Cartoon male bureaucrat with thick glasses, bow tie, holding multiple colored maps and rulers, stern but well-meaning expression, office setting with filing cabinets',
    backgroundColor: '#DC2626',
    politicalAlignment: 'Business'
  },
  {
    id: 'council-member-district-2',
    villainName: 'Captain Green Space',
    realName: 'Ana Isabel Morales',
    role: 'Council Member',
    district: 2,
    villainType: 'Eco-Warrior',
    evilPlan: 'To turn all of Santa Ana into one giant community garden with mandatory composting',
    weakness: 'Stops mid-sentence to rescue any insect or small plant',
    catchphrase: 'Think of the trees! And the bees! And the carbon footprint!',
    imagePrompt: 'Cartoon female environmentalist with flowing cape made of leaves, flower crown, holding a small potted plant, determined heroic pose, nature background with wind turbines',
    backgroundColor: '#059669',
    politicalAlignment: 'Progressive'
  },
  {
    id: 'council-member-district-3',
    villainName: 'The Budget Baron',
    realName: 'Carlos Eduardo Hernández',
    role: 'Council Member',
    district: 3,
    villainType: 'Financial Mastermind',
    evilPlan: 'To optimize every city expense down to the penny using complex spreadsheets and cost-benefit analyses',
    weakness: 'Cannot make decisions without at least three pie charts',
    catchphrase: 'But what about the ROI? *frantically types on calculator*',
    imagePrompt: 'Cartoon male accountant with suspenders, visor hat, surrounded by floating spreadsheets and calculators, money signs in background, focused intense expression',
    backgroundColor: '#B45309',
    politicalAlignment: 'Business'
  },
  {
    id: 'council-member-district-4',
    villainName: 'Professor Parking',
    realName: 'Rosa María Vásquez',
    role: 'Council Member',
    district: 4,
    villainType: 'Transportation Tyrant',
    evilPlan: 'To solve all of Santa Ana\'s problems through perfect parking management and traffic optimization',
    weakness: 'Gets lost in her own traffic flow diagrams',
    catchphrase: 'If we just add more bike lanes and parking meters...',
    imagePrompt: 'Cartoon female traffic engineer with hard hat, holding traffic cones and street signs, surrounded by miniature cars and road maps, enthusiastic problem-solver expression',
    backgroundColor: '#7C3AED',
    politicalAlignment: 'Progressive'
  },
  {
    id: 'council-member-district-5',
    villainName: 'The Safety Sergeant',
    realName: 'Miguel Ángel Jiménez',
    role: 'Council Member',
    district: 5,
    villainType: 'Security Specialist',
    evilPlan: 'To make Santa Ana the safest city in the world through high-tech surveillance and emergency preparedness',
    weakness: 'Has evacuation plans for scenarios that will never happen',
    catchphrase: 'Safety first! Safety second! Safety always!',
    imagePrompt: 'Cartoon male security guard with whistle, clipboard with safety checklists, wearing multiple safety badges, protective gear, confident but overly cautious expression',
    backgroundColor: '#DC2626',
    politicalAlignment: 'Moderate'
  },
  {
    id: 'council-member-district-6',
    villainName: 'The Recreation Ruler',
    realName: 'Carmen Teresa López',
    role: 'Council Member',
    district: 6,
    villainType: 'Fun Overlord',
    evilPlan: 'To organize Santa Ana into the most fun city ever with mandatory community events and recreational activities',
    weakness: 'Cannot stop organizing activities, even for mundane things',
    catchphrase: 'We need more festivals! And parades! And community sing-alongs!',
    imagePrompt: 'Cartoon female event planner with party hat, holding balloons and event schedules, surrounded by confetti and celebration banners, overly enthusiastic expression',
    backgroundColor: '#EC4899',
    politicalAlignment: 'Progressive'
  }
]

export function getVillainByMemberId(memberId: string): VillainProfile | undefined {
  return CARTOON_VILLAIN_COUNCIL.find(villain => villain.id === memberId)
}

export function generateVillainBiography(villain: VillainProfile) {
  const backstories = {
    'Mad Scientist Mayor': 'Started as a city budget analyst, discovered she could optimize municipal operations with scientific precision. Rose through the ranks by creating increasingly elaborate systems for city management.',
    'Bureaucratic Overlord': 'Former city planner who memorized every zoning law in California. Believes that perfect organization can solve any urban problem.',
    'Eco-Warrior': 'Environmental science professor turned activist. Convinced that Santa Ana can become a model eco-city through grassroots community action.',
    'Financial Mastermind': 'CPA who ran a successful local business before entering politics. Obsessed with fiscal responsibility and making every tax dollar count.',
    'Transportation Tyrant': 'Former traffic engineer who sees cities as complex systems that can be optimized through better transportation planning.',
    'Security Specialist': 'Retired fire chief who believes in being prepared for every possible emergency scenario.',
    'Fun Overlord': 'Former elementary school teacher and event coordinator who thinks community building happens through shared activities and celebrations.'
  }

  return {
    villainOrigin: backstories[villain.villainType as keyof typeof backstories],
    secretIdentity: `Mild-mannered ${villain.realName} by day, ${villain.villainName} by night (and during city council meetings)`,
    allies: 'Fellow council members who share similar policy goals',
    nemesis: 'Red tape, budget constraints, and citizens who don\'t appreciate their well-intentioned schemes',
    headquarters: villain.district ? `District ${villain.district} Office (with secret lair in basement)` : 'Mayor\'s Office (with rotating command center)',
    powers: generateVillainPowers(villain.villainType)
  }
}

function generateVillainPowers(villainType: string): string[] {
  const powers = {
    'Mad Scientist Mayor': [
      'Super Speed Spreadsheet Creation',
      'Budget Formula Memorization',
      'Scientific Method Application to Everything',
      'Laser-Focus on Municipal Efficiency'
    ],
    'Bureaucratic Overlord': [
      'Instant Regulation Recall',
      'Perfect Filing System Memory',
      'Color-Coded Organization Vision',
      'Red Tape Manipulation'
    ],
    'Eco-Warrior': [
      'Plant Growth Acceleration',
      'Carbon Footprint Detection',
      'Renewable Energy Enthusiasm',
      'Composting Expertise'
    ],
    'Financial Mastermind': [
      'Instant Cost-Benefit Analysis',
      'ROI Calculation Speed',
      'Budget Balancing Magic',
      'Penny-Pinching Precision'
    ],
    'Transportation Tyrant': [
      'Traffic Flow Optimization',
      'Parking Space Maximization',
      'Bike Lane Design Mastery',
      'Transit Schedule Perfection'
    ],
    'Security Specialist': [
      'Emergency Plan Creation',
      'Risk Assessment Vision',
      'Safety Protocol Memory',
      'Disaster Preparedness'
    ],
    'Fun Overlord': [
      'Event Planning Speed',
      'Community Enthusiasm Generation',
      'Festival Organization Magic',
      'Celebration Coordination'
    ]
  }

  return powers[villainType as keyof typeof powers] || ['General Municipal Powers']
}