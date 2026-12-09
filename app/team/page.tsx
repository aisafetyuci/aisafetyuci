import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { coffeeChats } from '../data/links'
import { advisors, board, teamMemberId, type TeamMember } from '../data/team'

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

// One card per board member: photo, role, bio, and a coffee-chat link if they have one.
function BoardCard({ person }: { person: TeamMember }) {
  const coffeeChat = coffeeChats.find((chat) => chat.fullName === person.name)
  return (
    <article id={teamMemberId(person.name)} className="surface-card flex h-full w-full max-w-sm flex-col items-center p-6 text-center scroll-mt-24">
      <div className="mb-4 flex h-40 w-40 items-center justify-center overflow-hidden rounded-full bg-gray-100">
        {person.image ? (
          <Image src={person.image} alt={person.name} width={192} height={192} className="h-full w-full object-cover" />
        ) : (
          <Initials name={person.name} className="text-5xl" />
        )}
      </div>
      <h3 className="text-xl font-semibold text-brand">
        <MemberName person={person} />
      </h3>
      <p className="mt-2 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-accent">{person.role}</p>
      {person.bio && <p className="mt-3 text-sm leading-relaxed text-gray-600">{person.bio}</p>}
      {coffeeChat && (
        <div className="mt-auto w-full pt-5">
          <a href={coffeeChat.url} target="_blank" rel="noopener noreferrer" aria-label={`Book a coffee chat with ${person.name}`} className="button-secondary w-full">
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
        <p className="mt-2 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-accent">{person.role}</p>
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
          <h2 id="board-heading" className="text-3xl font-semibold text-brand mb-10 text-center">Board of Directors</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {board.map((person) => (
              <div key={person.name} className="flex justify-center w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)]">
                <BoardCard person={person} />
              </div>
            ))}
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
