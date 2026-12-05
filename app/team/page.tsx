import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { coffeeChats } from '../data/links'
import { advisors, executiveBoard, organizers, programTeams, teamMemberId, type TeamMember } from '../data/team'

const pageTitle = 'Team'
const pageDescription = "Meet the people behind AISCI — the students, researchers, and advisors working on AI safety at UC Irvine."

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: '/team' },
  openGraph: {
    title: `${pageTitle} | AI Safety Collective at Irvine`,
    description: pageDescription,
    url: 'https://aisafetyuci.org/team',
    type: 'website',
    images: [],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${pageTitle} | AI Safety Collective at Irvine`,
    description: pageDescription,
    images: [],
  },
}

function MemberName({ person }: { person: TeamMember }) {
  if (!person.website) return <>{person.name}</>
  return (
    <a
      href={person.website}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={person.website.includes('linkedin.com/') ? `${person.name} on LinkedIn` : `${person.name}'s personal website`}
      className="underline underline-offset-2 hover:text-gray-500 transition-colors"
    >
      {person.name}
    </a>
  )
}

function Initials({ name, className }: { name: string; className: string }) {
  return (
    <span aria-hidden="true" className={`font-medium text-brand-accent ${className}`}>
      {name.split(' ').map((part) => part[0]).join('')}
    </span>
  )
}

function MemberProfile({ person, isLead = false }: { person: TeamMember; isLead?: boolean }) {
  const coffeeChat = coffeeChats.find((chat) => chat.fullName === person.name)

  return (
    <div id={teamMemberId(person.name)} className="flex flex-col items-center scroll-mt-24">
      <div className={`mb-4 flex items-center justify-center overflow-hidden rounded-full bg-gray-100 ${isLead ? 'h-40 w-40' : 'h-28 w-28'}`}>
        {person.image ? (
          <Image src={person.image} alt={person.name} width={320} height={320} className="h-full w-full object-cover" />
        ) : (
          <Initials name={person.name} className={isLead ? 'text-5xl' : 'text-3xl'} />
        )}
      </div>
      <h3 className={`font-semibold text-brand ${isLead ? 'text-xl' : 'text-lg'}`}>
        <MemberName person={person} />
      </h3>
      <p className="text-sm font-medium text-gray-500">{person.role}</p>
      {person.bio && <p className="mt-3 text-sm leading-relaxed text-gray-600">{person.bio}</p>}
      {coffeeChat && (
        <a href={coffeeChat.url} target="_blank" rel="noopener noreferrer" aria-label={`Book a chat with ${person.name}`} className="button-secondary mt-4">
          {isLead ? 'Book a coffee chat' : 'Book a chat'} <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  )
}

function TeamCard({ person, isLead = false }: { person: TeamMember; isLead?: boolean }) {
  return (
    <article className="surface-card flex h-full w-full max-w-sm flex-col items-center p-6 text-center">
      {person.team && <p className="mb-5 text-sm font-semibold text-brand-accent">{person.team}</p>}
      <MemberProfile person={person} isLead={isLead} />
    </article>
  )
}

function AdvisorCard({ person }: { person: TeamMember }) {
  return (
    <article id={teamMemberId(person.name)} className="surface-card grid h-full items-center gap-6 p-6 sm:grid-cols-[12rem_minmax(0,1fr)] sm:p-8">
      <div className="flex min-w-0 flex-col items-center text-center">
        {person.image && (
          <Image
            src={person.image}
            alt={person.name}
            width={384}
            height={384}
            className="aspect-square w-48 rounded-full object-cover"
          />
        )}
        <h3 className="mt-4 text-xl font-semibold text-brand">
          {person.website ? (
            <a href={person.website} target="_blank" rel="noopener noreferrer" className="underline decoration-brand/25 underline-offset-4 transition-colors hover:text-brand-accent">
              {person.name}
            </a>
          ) : person.name}
        </h3>
        <p className="mt-2 text-sm font-medium text-brand-accent">{person.role}</p>
      </div>
      {person.bioPoints ? (
        <ul className="min-w-0 list-disc space-y-4 pl-5 text-base leading-relaxed text-gray-600 marker:text-brand-accent">
          {person.bioPoints.map((point) => <li key={point}>{point}</li>)}
        </ul>
      ) : person.bio && <p className="min-w-0 text-base leading-relaxed text-gray-600">{person.bio}</p>}
    </article>
  )
}

export default function Team() {
  return (
    <main className="min-h-screen bg-brand-wash">
      <div className="site-container pt-12 pb-2">
        <div className="page-header">
          <h1 className="page-title">Team</h1>
        </div>
      </div>

      <div className="site-container pt-12 pb-16">
        <section aria-labelledby="board-heading" className="mb-16">
          <h2 id="board-heading" className="mb-10 text-center text-3xl font-semibold text-brand">Executive Board</h2>
          <div className="grid justify-items-center gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {programTeams.map((team) => {
              const lead = executiveBoard.find((person) => person.team === team)
              return lead && <TeamCard key={lead.name} person={lead} isLead />
            })}
          </div>
        </section>
        <section aria-labelledby="organizers-heading" className="mb-16">
          <h2 id="organizers-heading" className="mb-10 text-center text-3xl font-semibold text-brand">Organizers</h2>
          <div className="mx-auto grid max-w-[49.5rem] justify-items-center gap-6 sm:grid-cols-2">
            {organizers.map((person) => <TeamCard key={person.name} person={person} />)}
          </div>
        </section>
        <section aria-labelledby="advisors-heading" className="mb-16">
          <h2 id="advisors-heading" className="text-3xl font-semibold text-brand mb-10 text-center">Advisors</h2>
          <div className="grid gap-6 xl:grid-cols-2">
            {advisors.map((person) => <AdvisorCard key={person.name} person={person} />)}
          </div>
        </section>

        <div className="bg-brand rounded-2xl p-6 sm:p-10 text-center mt-8">
          <p className="text-2xl font-bold text-white mb-2">Want to join our team?</p>
          <p className="text-brand-soft mb-6">Get involved with AISCI and help advance AI safety at UCI.</p>
          <Link href="/get-involved" className="button-inverse">
            Get Involved
          </Link>
        </div>
      </div>
    </main>
  )
}
