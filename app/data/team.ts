import type { ReactNode } from 'react'

// Team members shown on /team. Blog bylines also look authors up here by exact name.
export interface TeamMember {
  name: string
  role: string
  bio?: ReactNode
  bioPoints?: string[]
  image?: string
  website?: string
  linkedin?: string
  // Program team this person works on. Not shown on /team right now.
  team?: ProgramTeam
}

// Program teams that board members work on.
export const programTeams = [
  'Operations and Communications',
  'Fellowship and Education',
  'Events, Marketing, and Community',
  'Incubator and Research',
] as const
export type ProgramTeam = (typeof programTeams)[number]

// Board of directors, in the order /team shows them. Everyone listed here is a board member.
export const board: TeamMember[] = [
  {
    name: 'Ivan Shishkin',
    role: 'President',
    team: 'Operations and Communications',
    bio: 'Ivan is an honors CS student at UC Irvine who leads AISCI full-time as president. Previously, he was a software engineer and a researcher at the Digital Learning Lab at UC Irvine.',
    image: '/images/team/ivan-shishkin-2026-centered.jpg',
    website: 'https://www.ivanshishkin.com/',
  },
  {
    name: 'Dominic Mascetti',
    role: 'Intro Fellowship Lead',
    team: 'Fellowship and Education',
    bio: 'Dominic leads AISCI’s Intro Fellowship and helps fellows find their next steps in AI safety. His interests include AI governance, field strategy, and writing.',
    image: '/images/team/dominic-mascetti.jpg',
    website: 'https://dominicmascetti.com/',
  },
  {
    name: 'Prema Suthaharan',
    role: 'Events Lead',
    team: 'Events, Marketing, and Community',
    bio: 'Prema is an AI/ML engineering intern at Optum, with past internships at Medtronic and KPMG. She leads AISCI’s Events, Marketing, and Community team. She was previously events director and facilitator for AISCI.',
    image: '/images/team/prema-suthaharan.jpg',
    website: 'https://premasuthaharan.com/',
  },
  {
    name: 'Swaraag Sistla',
    role: 'Incubator Lead',
    team: 'Incubator and Research',
    bio: 'Swaraag is working on building value generalization into current LLMs. He leads AISCI’s Incubator and Research team and its technical research initiatives.',
    image: '/images/team/swaraag-sistla.jpg',
    website: 'https://www.linkedin.com/in/swaraagsistla',
  },
  {
    name: 'Ali Eldaoushy',
    role: 'Policy Fellowship Lead',
    team: 'Fellowship and Education',
    bio: 'Ali is a CS student specializing in Intelligent Systems, working as a software engineer. He previously worked on WebReg at UCI’s OIT and in online e-commerce businesses. He will be leading AISCI’s Policy Fellowship.',
    image: '/images/team/ali-eldaoushy.jpg',
    website: 'https://alieldaoushy.com/',
  },
  {
    name: 'Avanish Davuluri',
    role: 'Incubator Mentor',
    team: 'Incubator and Research',
    bio: 'Avanish is a CS and economics student at UC Irvine who mentors projects in AISCI’s Incubator. Previously, he was a technology intern at FINRA, where he worked on AWS and distributed systems.',
    image: '/images/team/avanish-davuluri.jpg',
    website: 'https://www.linkedin.com/in/avanish-davuluri-710a422a7/',
  },
]

export const advisors: TeamMember[] = [
  {
    name: 'Harry Waterman',
    role: 'Advisor',
    bioPoints: [
      'Harry works on special projects at BlueDot Impact. Previously, he was a Generator fellow at Constellation focused on scaling AI safety.',
      'He also previously helped with operations and event coordination at BlueDot Impact and organized AISCI.',
      'He studied computational mathematics at UC Irvine and continues to advise AISCI.',
    ],
    image: '/images/team/harry-waterman.jpg',
    website: 'https://harrywaterman.com/',
    linkedin: 'https://www.linkedin.com/in/harry-waterman/',
  },
  {
    name: 'Helena Tran',
    role: 'Founder/Advisor',
    bioPoints: [
      'Helena works in recruiting at METR. Previously, she coordinated programs at Constellation and ran its Generator Residency, and contracted with Kairos for OASIS and SPAR.',
      'She has researched deception and collusion in LLMs through UChicago’s Existential Risk Laboratory, SPAR, and AI Safety Camp, and completed ARENA 6.0.',
      'Most importantly, she founded AISCI while studying applied mathematics and computer science at UC Irvine.',
    ],
    image: '/images/team/helena-tran-linkedin.png',
    website: 'https://helenatran.com/',
    linkedin: 'https://www.linkedin.com/in/helena-t-tran/',
  },
]

export const allTeamMembers: TeamMember[] = [...board, ...advisors]

// Anchor id for a member's card on /team (e.g. "Ivan Shishkin" -> "ivan-shishkin").
export function teamMemberId(name: string) {
  return name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

export function findTeamMember(name: string) {
  return allTeamMembers.find((member) => member.name === name)
}
