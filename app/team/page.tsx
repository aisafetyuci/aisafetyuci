import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { coffeeChats } from '../data/links'
import { advisors, executiveBoard, organizers, programTeams, teamMemberId, type ProgramTeam, type TeamMember } from '../data/team'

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

// One card per program team: its board lead up top, the organizers who help run it below.
function TeamCard({ team, lead, members }: { team: ProgramTeam; lead: TeamMember; members: TeamMember[] }) {
  const coffeeChat = coffeeChats.find((chat) => chat.fullName === lead.name)
  return (
    <article aria-label={team} className="surface-card flex flex-col items-center text-center p-6 w-full max-w-sm h-full">
      <h3 className="mb-5 text-sm font-semibold text-brand-accent">{team}</h3>
      <div id={teamMemberId(lead.name)} className="flex flex-col items-center scroll-mt-24">
        <div className="flex w-40 h-40 items-center justify-center rounded-full overflow-hidden bg-gray-100 mb-4">
          {lead.image ? (
            <Image src={lead.image} alt={lead.name} width={192} height={192} className="w-full h-full object-cover" />
          ) : (
            <Initials name={lead.name} className="text-5xl" />
          )}
        </div>
        <h4 className="text-xl font-semibold text-brand">
          <MemberName person={lead} />
        </h4>
        <p className="text-sm font-medium text-gray-500">{lead.role}</p>
        <p className="mt-2 mb-3 rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand-accent">Board</p>
        {lead.bio && <p className="text-gray-600 text-sm leading-relaxed">{lead.bio}</p>}
      </div>
      {members.length > 0 && (
        <div className="mt-5 w-full border-t border-brand-border pt-4">
          <p className="mb-3 text-xs font-medium text-gray-500">Team</p>
          <ul className="space-y-3">
            {members.map((member) => (
              <li key={member.name} id={teamMemberId(member.name)} className="flex items-center gap-3 text-left scroll-mt-24">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-100">
                  {member.image ? (
                    <Image src={member.image} alt={member.name} width={96} height={96} className="h-full w-full object-cover" />
                  ) : (
                    <Initials name={member.name} className="text-base" />
                  )}
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-brand">
                    <MemberName person={member} />
                  </h4>
                  <p className="text-xs text-gray-500">{member.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
      {coffeeChat && (
        <div className="mt-auto w-full pt-5">
          <a href={coffeeChat.url} target="_blank" rel="noopener noreferrer" aria-label={`Book a coffee chat with ${lead.name}`} className="button-secondary w-full">
            Book a coffee chat <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}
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
        <section aria-labelledby="teams-heading" className="mb-16">
          <h2 id="teams-heading" className="text-3xl font-semibold text-brand mb-3 text-center">Our Teams</h2>
          <p className="mx-auto mb-10 max-w-2xl text-center text-gray-600">
            Each team is led by a member of our board, with organizers who help run its work.
          </p>
          <div className="flex flex-wrap justify-center gap-12">
            {programTeams.map((team) => {
              const lead = executiveBoard.find((member) => member.team === team)
              if (!lead) return null
              return (
                <div key={team} className="flex justify-center w-full sm:w-[calc(50%-1.5rem)] xl:w-[calc(25%-2.25rem)]">
                  <TeamCard team={team} lead={lead} members={organizers.filter((member) => member.team === team)} />
                </div>
              )
            })}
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
