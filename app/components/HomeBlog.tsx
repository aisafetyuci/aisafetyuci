import Link from 'next/link'
import type { Post } from '../lib/blog'
import PostCard from '../blog/_components/PostCard'

// Homepage "Latest from the blog": same lead rule as /blog (the featured post, else the newest) as a
// large card, then the two newest others as rows.
// Renders nothing while there are no published posts.
export default function HomeBlog({ posts }: { posts: Post[] }) {
  const [lead, ...rest] = posts
  if (!lead) return null

  return (
    <section id="blog" aria-labelledby="blog-heading" className="scroll-mt-16 pt-16 sm:pt-20">
      <div className="site-container">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h2 id="blog-heading" className="text-3xl font-semibold text-brand sm:text-4xl">Latest from the blog</h2>
          <Link href="/blog" className="whitespace-nowrap text-sm font-semibold text-brand hover:text-brand-accent">Read the blog →</Link>
        </div>
        <PostCard post={lead} featured headingLevel="h3" />
        {rest.length > 0 && (
          <ul className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
            {rest.map((post) => <li key={post.slug}><PostCard post={post} /></li>)}
          </ul>
        )}
      </div>
    </section>
  )
}
