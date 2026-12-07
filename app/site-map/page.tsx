import type { Metadata } from "next";
import Link from "next/link";
import { Map, ArrowRight, FileText, Building2, Scale, Newspaper } from "lucide-react";
import { SITE_SECTIONS, getBlogLinks } from "@/lib/siteLinks";

export const metadata: Metadata = {
  title: "AllChat Sitemap",
  description:
    "Browse every page on the AllChat website: product features, pricing, docs, company pages, blog posts and legal policies, all in one place.",
};

// Re-render hourly so newly published blog posts show up.
export const revalidate = 3600;

const sectionIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Main: FileText,
  Company: Building2,
  Legal: Scale,
};

function PageLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link
        href={href}
        className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm md:text-base text-gray-600 hover:bg-[#f0fdf4] hover:text-[#075E54] transition-colors duration-300"
      >
        <span className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 bg-[#25D366] rounded-full flex-shrink-0"></span>
          {label}
        </span>
        <ArrowRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#25D366]" />
      </Link>
    </li>
  );
}

export default async function SiteMapPage() {
  const blogs = await getBlogLinks();

  return (
    <div className="min-h-screen bg-[#FAFEFB] text-gray-800 overflow-x-hidden font-sans selection:bg-[#25D366]/20">

      {/* Hero Section */}
      <section className="relative pt-40 md:pt-48 pb-16 md:pb-20 overflow-hidden bg-gradient-to-b from-[#f0fdf4] to-[#FAFEFB]">
        <div className="absolute top-20 left-1/4 h-72 w-72 md:h-96 md:w-96 bg-[#25D366]/10 rounded-full filter blur-[80px] md:blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-10 right-1/4 h-80 w-80 md:h-[500px] md:w-[500px] bg-[#075E54]/5 rounded-full filter blur-[90px] md:blur-[120px] pointer-events-none"></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 z-10 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl md:rounded-3xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-green-100/50 mb-6 md:mb-8">
            <Map className="w-8 h-8 md:w-10 md:h-10 text-[#25D366]" />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#0B1F1A] tracking-tight mb-6 md:mb-8 leading-[1.1]">
            Sitemap
          </h1>
          <p className="text-base md:text-lg text-gray-500 leading-relaxed font-light px-4 max-w-3xl mx-auto">
            Every page on the AllChat website in one place. Looking for something specific? Jump straight to it below.
          </p>
        </div>
      </section>

      {/* Sections */}
      <section className="pb-16 md:pb-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-6 md:space-y-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SITE_SECTIONS.map((section) => {
              const Icon = sectionIcons[section.title] ?? FileText;
              return (
                <div
                  key={section.title}
                  className="bg-white p-6 md:p-8 rounded-[2rem] border border-gray-100 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.05)] h-full"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#075E54]" />
                    </div>
                    <h2 className="text-xl font-bold text-[#0B1F1A] tracking-tight">{section.title}</h2>
                  </div>
                  <ul className="space-y-1">
                    {section.pages.map((p) => (
                      <PageLink key={p.path} href={p.path} label={p.label} />
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {blogs.length > 0 && (
            <div className="bg-white p-6 md:p-10 rounded-[2rem] border border-gray-100 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-[#25D366] to-[#075E54]"></div>
              <div className="pl-2 md:pl-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center">
                    <Newspaper className="w-5 h-5 text-[#075E54]" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-[#0B1F1A] tracking-tight">Blog Posts</h2>
                  <span className="text-xs font-medium text-gray-500 bg-[#FAFEFB] border border-gray-100 px-2.5 py-1 rounded-full">{blogs.length}</span>
                </div>
                <ul className="grid md:grid-cols-2 gap-x-6 gap-y-1">
                  {blogs.map((b) => (
                    <PageLink key={b.slug} href={`/blogs/${b.slug}`} label={b.title} />
                  ))}
                </ul>
              </div>
            </div>
          )}

          <p className="text-center text-sm text-gray-400">
            Search engines can use our{" "}
            <a href="/sitemap.xml" className="text-[#075E54] underline underline-offset-2 hover:text-[#25D366]">XML sitemap</a>.
          </p>
        </div>
      </section>
    </div>
  );
}
