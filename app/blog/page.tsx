/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Metadata } from 'next'
import Link from 'next/link'
import BlogImage from '@/components/BlogImage'
import { getBlogSummaries } from '@/lib/blogData'

// Cached and re-rendered at most every 5 minutes (and immediately when a blog is saved).
export const revalidate = 300

export const metadata: Metadata = {
  title: "Blog: WhatsApp Marketing & Automation Tips",
  description:
    "Practical guides on the WhatsApp Business API, pricing, chatbots, broadcast campaigns and team inboxes to help Indian businesses sell and support on WhatsApp.",
  alternates: { canonical: '/blog' },
}


/* -------------------------------------------------------------------------- */
/*  Types & helpers                                                           */
/* -------------------------------------------------------------------------- */

type BlogCardData = {
  _id: string
  slug: string
  title: string
  writer: string
  bannerImage: string
  readingTime: string
  date: string
}

function formatDate(value: unknown) {
  if (!value) return ''
  const d = new Date(value as string)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

function Meta({ items }: { items: string[] }) {
  const list = items.filter(Boolean)
  if (list.length === 0) return null
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium uppercase tracking-[0.14em] text-[#6b7a75]">
      {list.map((item, i) => (
        <span key={i} className="inline-flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className="h-[3px] w-[3px] rounded-full bg-[#b5c0bc]" />}
          {item}
        </span>
      ))}
    </p>
  )
}

/* -------------------------------------------------------------------------- */
/*  Page (server component — fetches from MongoDB)                            */
/*  Images keep their natural ratio (w-full h-auto) so they are never cropped */
/* -------------------------------------------------------------------------- */

export default async function BlogsPage() {
  const docs = await getBlogSummaries()

  const blogs: BlogCardData[] = docs.map((d) => ({
    _id: d.id,
    slug: d.slug,
    title: d.title,
    writer: d.writer,
    bannerImage: d.bannerSrc,
    readingTime: d.readingTime,
    date: formatDate(d.createdAt),
  }))

  const feature = blogs[0]
  const rest = blogs.slice(1)

  return (
    <div className="min-h-screen bg-[#FBFBF8] pb-24 pt-32 text-[#0B1F1A] sm:pt-36">
      <style>{`
        @keyframes bl-fade { from { opacity: 0 } to { opacity: 1 } }
        .bl-fade { animation: bl-fade .6s ease-out both; }
        @media (prefers-reduced-motion: reduce) { .bl-fade { animation: none; } }
      `}</style>

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* ------------------------------ masthead ------------------------------ */}
        <header className="bl-fade border-b border-[#0B1F1A]/10 pb-10 text-center sm:pb-14">
          <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#075E54]">
            The AllChat Journal
          </p>
          <h1
            className="mt-4 text-5xl font-medium tracking-tight text-[#0B1F1A] sm:text-6xl md:text-7xl"
          >
            Blog
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#5b6b66] sm:text-lg">
            Thoughts, stories, and ideas from our writers — fresh off the desk.
          </p>
        </header>

        {blogs.length === 0 ? (
          /* ----------------------------- empty state ----------------------------- */
          <div className="bl-fade mx-auto max-w-md py-24 text-center">
            <h2 className="text-3xl font-medium text-[#0B1F1A]">
              No stories yet
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#6b7a75]">
              Fresh articles are on the way. Check back soon — great stories take a little time
              to write.
            </p>
          </div>
        ) : (
          <>
            {/* ---------------------------- featured post ---------------------------- */}
            {feature && (
              <section className="bl-fade py-12 sm:py-16">
                <Link
                  href={`/blog/${feature.slug}`}
                  className="group grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14"
                >
                  {feature.bannerImage && (
                    <div className="overflow-hidden rounded-xl border border-[#0B1F1A]/[0.08] bg-[#eef1ee]">
                      <BlogImage
                        first
                        sizes="(min-width: 1152px) 630px, 100vw"
                        src={feature.bannerImage}
                        alt={feature.title}
                        className="block h-auto w-full transition-opacity duration-300 group-hover:opacity-90"
                      />
                    </div>
                  )}

                  <div>
                    <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#075E54]">
                      Featured
                    </p>
                    <h2
                      className="text-3xl font-medium leading-[1.15] tracking-tight text-[#0B1F1A] decoration-[#075E54]/40 decoration-1 underline-offset-[6px] group-hover:underline sm:text-4xl lg:text-[2.6rem]"
                    >
                      {feature.title}
                    </h2>
                    <div className="mt-6">
                      <Meta items={[feature.writer && `By ${feature.writer}`, feature.date, feature.readingTime]} />
                    </div>
                    <span className="mt-8 inline-flex items-center gap-2 border-b border-[#075E54]/30 pb-1 text-sm font-semibold text-[#075E54] transition-colors group-hover:border-[#075E54]">
                      Read article
                      <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              </section>
            )}

            {/* ---------------------------- all articles ---------------------------- */}
            {rest.length > 0 && (
              <section className="border-t border-[#0B1F1A]/10 pt-12 sm:pt-16">
                <div className="mb-10 flex items-baseline justify-between gap-4">
                  <h2 className="text-2xl font-medium text-[#0B1F1A] sm:text-3xl">
                    More stories
                  </h2>
                  <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#8a9893]">
                    {rest.length} {rest.length === 1 ? 'article' : 'articles'}
                  </span>
                </div>

                <div className="columns-1 gap-x-10 sm:columns-2 lg:columns-3">
                  {rest.map((blog) => (
                    <Link
                      key={blog._id}
                      href={`/blog/${blog.slug}`}
                      className="bl-fade group mb-12 block break-inside-avoid"
                    >
                      {blog.bannerImage && (
                        <div className="overflow-hidden rounded-lg border border-[#0B1F1A]/[0.08] bg-[#eef1ee]">
                          <BlogImage
                            sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
                            src={blog.bannerImage}
                            alt={blog.title}
                            className="block h-auto w-full transition-opacity duration-300 group-hover:opacity-90"
                          />
                        </div>
                      )}
                      <h3
                        className="mt-5 text-[1.35rem] font-medium leading-snug text-[#0B1F1A] decoration-[#075E54]/40 decoration-1 underline-offset-4 group-hover:underline"
                      >
                        {blog.title}
                      </h3>
                      <div className="mt-3">
                        <Meta items={[blog.writer, blog.date, blog.readingTime]} />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  )
}
