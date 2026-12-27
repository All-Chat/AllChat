/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import BlogContent from '@/components/BlogContent'
import BlogImage from '@/components/BlogImage'
import { JsonLd, SITE } from '@/components/JsonLd'
import { Trail } from '@/components/Trail'
import { getBlogBySlug, getBlogSummaries } from '@/lib/blogData'
import { describesArticle, dropDeadLinks } from '@/lib/blogLinks'

// Cached and re-rendered at most every 5 minutes (and immediately when a blog is
// saved in /create-blog). Was force-dynamic, which hit MongoDB on every visit and let
// the meta tags stream in late, so SEO extensions sometimes found none.
export const revalidate = 300

// Render each post on its first visit, then serve it from the cache.
export function generateStaticParams() {
  return []
}


interface PageProps {
  params: Promise<{ slug: string }>
}

/* -------------------------------------------------------------------------- */
/*  SEO Meta Tags (unchanged — your canonical + meta logic preserved)         */
/* -------------------------------------------------------------------------- */

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const blog = await getBlogBySlug(slug)

  if (!blog) {
    return {
      title: 'Blog Not Found',
      description: 'The blog you are looking for does not exist.',
      robots: { index: false, follow: false },
    }
  }

  const title = (blog as any).metaTitle || (blog as any).title, day = (d: unknown) => (d ? new Date(d as string).toISOString() : undefined)

  return {
    title,
    openGraph: {
      type: 'article', siteName: 'AllChat', locale: 'en_IN', url: `/blog/${(blog as any).slug}`,
      publishedTime: day((blog as any).createdAt), modifiedTime: day((blog as any).updatedAt),
      images: [{ url: (blog as any).bannerSrc || '/opengraph-image', alt: title }],
    },
    description:
      (blog as any).metaDescription ||
      String((blog as any).content || '')
        .replace(/<[^>]*>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 155) ||
      '',
    alternates: {
      // Older posts may have a saved canonical URL that still uses /blogs/.
      canonical:
        ((blog as any).canonicalUrl as string | undefined)?.replace('/blogs/', '/blog/') ||
        `/blog/${(blog as any).slug}`,
    },
  }
}

/* -------------------------------------------------------------------------- */
/*  Blog Detail Page — classic editorial layout                               */
/*  • Meta, title and author first, then the banner at its natural ratio      */
/*  • Reading column on the left, "More articles" rail on the right           */
/* -------------------------------------------------------------------------- */

function MetaDot() {
  return <span aria-hidden="true" className="h-[3px] w-[3px] rounded-full bg-[#b5c0bc]" />
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params
  const blog = (await getBlogBySlug(slug)) as any

  if (!blog) {
    notFound()
  }

  const serializedBlog = {
    ...blog,
    createdAt: blog.createdAt
      ? new Date(blog.createdAt).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : '',
  }

  /* "More articles" rail — latest posts excluding the current one */
  const allDocs = await getBlogSummaries()
  const moreDocs = allDocs.filter((d) => d.slug !== slug).slice(0, 5)
  const content = dropDeadLinks(String(blog.content || ''), new Set(allDocs.map((d) => d.slug)))

  const moreBlogs = moreDocs.map((d) => ({
    title: d.title,
    writer: d.writer || undefined,
    bannerImage: d.bannerSrc,
    readingTime: d.readingTime || undefined,
    href: `/blog/${d.slug}`,
  }))

  const initial = (serializedBlog.writer || 'A').trim().charAt(0).toUpperCase()

  return (
    <div className="min-h-screen bg-[#FBFBF8] pb-24 text-[#0B1F1A]">
      <style>{`
        @keyframes bl-fade { from { opacity: 0 } to { opacity: 1 } }
        .bl-fade { animation: bl-fade .6s ease-out both; }
        @media (prefers-reduced-motion: reduce) { .bl-fade { animation: none; } }
      `}</style>

      {/* JSON-LD schema markup for Google (unchanged) */}
      {/* Some saved markup includes its own <script> tag; strip it so the JSON-LD isn't nested. */}
      {blog.schemaMarkup && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: String(blog.schemaMarkup)
              .replace(/^\s*<script[^>]*>/i, '')
              .replace(/<\/script>\s*$/i, '')
              .trim(),
          }}
        />
      )}

      <Trail names={{ '/blog': 'Blog' }} last={blog.title} />
      {!describesArticle(String(blog.schemaMarkup || '')) && (
        <JsonLd
          data={{
            '@type': 'BlogPosting',
            headline: blog.title,
            mainEntityOfPage: `${SITE}/blog/${blog.slug}`,
            image: blog.bannerSrc ? new URL(blog.bannerSrc, SITE).href : `${SITE}/opengraph-image`,
            datePublished: blog.createdAt,
            dateModified: blog.updatedAt || blog.createdAt,
            author: { '@type': 'Organization', name: blog.writer || 'AllChat Editorial Team', url: `${SITE}/author` },
            publisher: { '@type': 'Organization', name: 'AllChat', logo: { '@type': 'ImageObject', url: `${SITE}/allchat-logo.png` } },
          }}
        />
      )}

      {/* pt-28 / pt-32 = comfortable margin below the fixed navbar */}
      <article className="bl-fade mx-auto w-full max-w-6xl px-4 pt-28 sm:px-8 sm:pt-32">
        {/* ------------------------------ back link ------------------------------ */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#5b6b66] transition-colors hover:text-[#075E54]"
        >
          <span aria-hidden="true">←</span>
          All articles
        </Link>

        {/* -------------------------------- header -------------------------------- */}
        <header className="mx-auto mt-10 max-w-3xl text-center sm:mt-14">
          <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[12px] font-medium uppercase tracking-[0.16em] text-[#6b7a75]">
            {serializedBlog.createdAt && <span>{serializedBlog.createdAt}</span>}
            {serializedBlog.createdAt && serializedBlog.readingTime && <MetaDot />}
            {serializedBlog.readingTime && <span>{serializedBlog.readingTime}</span>}
          </p>

          <h1
            className="mt-5 text-4xl font-medium leading-[1.12] tracking-tight text-[#0B1F1A] sm:text-5xl md:text-[3.4rem]"
          >
            {serializedBlog.title}
          </h1>

          {serializedBlog.writer && (
            <Link href="/author" className="group mt-8 flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#075E54]/20 bg-[#075E54]/[0.06] text-sm font-semibold text-[#075E54]"
              >
                {initial}
              </span>
              <p className="text-left text-sm leading-tight">
                <span className="block font-semibold text-[#0B1F1A] group-hover:underline">{serializedBlog.writer}</span>
                <span className="text-[#8a9893]">AllChat Editorial Team</span>
              </p>
            </Link>
          )}
        </header>

        {/* -------------------------------- banner -------------------------------- */}
        {serializedBlog.bannerSrc && (
          <figure className="mt-10 overflow-hidden rounded-xl border border-[#0B1F1A]/[0.08] bg-[#eef1ee] sm:mt-14">
            <BlogImage
              first
              sizes="(min-width: 1152px) 1088px, 100vw"
              src={serializedBlog.bannerSrc}
              alt={serializedBlog.title}
              className="block h-auto w-full"
            />
          </figure>
        )}

        {/* ------------------- reading column + "more articles" rail ------------------- */}
        <div className="mt-12 flex flex-col gap-16 sm:mt-16 xl:flex-row xl:items-start xl:justify-between xl:gap-12">
          {/* 44rem = 704px — the same width as the Content Studio canvas */}
          <div className="mx-auto w-full min-w-0 max-w-[44rem] xl:mx-0 xl:w-[44rem] xl:flex-none">
            <BlogContent content={content} />

            <div className="mt-16 border-t border-[#0B1F1A]/10 pt-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#075E54] underline-offset-4 hover:underline"
              >
                <span aria-hidden="true">←</span>
                Back to all articles
              </Link>
            </div>
          </div>

          {moreBlogs.length > 0 && (
            <aside
              aria-label="More articles"
              className="mx-auto w-full max-w-[44rem] shrink-0 xl:sticky xl:top-28 xl:mx-0 xl:w-[300px] xl:border-l xl:border-[#0B1F1A]/10 xl:pl-10"
            >
              <h2 className="text-xl font-medium text-[#0B1F1A]">
                More articles
              </h2>

              <ul className="mt-5 divide-y divide-[#0B1F1A]/10">
                {moreBlogs.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="group flex gap-4 py-5">
                      <span className="h-16 w-20 shrink-0 overflow-hidden rounded-md border border-[#0B1F1A]/[0.08] bg-[#eef1ee]">
                        {item.bannerImage && (
                          <BlogImage
                            sizes="80px"
                            src={item.bannerImage}
                            alt=""
                            className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-85"
                          />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className="line-clamp-3 block text-[1.02rem] font-medium leading-snug text-[#0B1F1A] decoration-[#075E54]/40 underline-offset-4 group-hover:underline"
                        >
                          {item.title}
                        </span>
                        <span className="mt-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-[#8a9893]">
                          {[item.writer, item.readingTime].filter(Boolean).join(' · ')}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href="/blog"
                className="mt-4 inline-flex items-center gap-2 border-b border-[#075E54]/30 pb-0.5 text-sm font-semibold text-[#075E54] transition-colors hover:border-[#075E54]"
              >
                View all articles
                <span aria-hidden="true">→</span>
              </Link>
            </aside>
          )}
        </div>
      </article>
    </div>
  )
}
