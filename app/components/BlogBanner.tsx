import Link from 'next/link'
import { getAllPosts } from '../lib/blog'
import { isResearchRoundOpen } from '../lib/research'

// Site-wide strip above the nav pointing to the newest published post (checked at build time).
// Hidden when there are no posts, and while ResearchBanner is showing, so there's never two strips.
export default function BlogBanner() {
  const latest = getAllPosts()[0]
  if (!latest) return null
  if (isResearchRoundOpen()) return null

  return (
    <aside aria-label="Latest blog post" className="bg-brand text-white">
      <div className="site-container py-2.5 text-center text-sm leading-relaxed">
        New on the blog: <span className="font-semibold">{latest.title}</span>{' '}
        <Link href={`/blog/${latest.slug}`} aria-label={`Read "${latest.title}"`} className="whitespace-nowrap font-semibold underline underline-offset-2 hover:text-white/80 focus-visible:outline-white">
          Read it <span aria-hidden="true">→</span>
        </Link>
      </div>
    </aside>
  )
}
