import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe, Mail } from "lucide-react";

const cols = [
  {
    title: "Product",
    links: [
      { label: "Our services", href: "/services" },
      { label: "AllChat", href: "/allchat" },
      { label: "AllChat features", href: "/features" },
      { label: "AllChat GMB", href: "/gmb" },
      { label: "AllChat pricing", href: "/pricing" },
      { label: "AllChat GMB pricing", href: "/pricing/gmb" },
      { label: "AllChat guides", href: "/docs" },
      { label: "AllChat GMB guides", href: "/docs/gmb" },
      { label: "For Automotive", href: "/automotive" },
      { label: "Open AllChat", href: "https://app.allchat.in/", external: true },
      { label: "Open AllChat GMB", href: "https://gmb.allchat.in/", external: true },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Blog", href: "/blog" },
      { label: "Authors", href: "/author" },
      { label: "The Real Leads", href: "https://www.therealleads.com/", external: true },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms", href: "/terms" },
      { label: "Data Deletion", href: "/data-deletion" },
      { label: "Cookie Policy", href: "/cookie-policy" },
      { label: "Acceptable Use", href: "/acceptable-use" },
      { label: "Security", href: "/security" },
      { label: "Sitemap", href: "/site-map" },
    ],
  },
];

const socials = [
  { name: "X", href: "https://x.com/allchatofficial", d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/132703929/", d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
  { name: "Facebook", href: "https://www.facebook.com/allchatindia", d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
  { name: "Instagram", href: "https://www.instagram.com/allchatofficial/", d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.332.014 7.052.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden text-white">
      <div className="border-t border-black/5 bg-white">
        <p className="mx-auto max-w-7xl px-5 py-6 text-center text-[14.5px] text-[#4b6358] lg:px-8">
          AllChat is a business communication platform developed by{" "}
          <a href="https://www.therealleads.com/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#075e54] transition hover:text-[#25d366]">
            The Real Leads
          </a>
          .
        </p>
      </div>

      <div className="relative bg-[#031510]">
      <div className="relative mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image src="/logo_black.svg" alt="AllChat" width={180} height={50} className="h-10 w-auto" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/55">
              AllChat for WhatsApp: live chat, campaigns, AI agents and a shop. AllChat GMB for Google: reviews, posts, ranking and bookings.
            </p>
            <a
              href="mailto:hello@allchat.in"
              className="group mt-7 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 py-2 pl-2 pr-5 text-sm font-medium transition hover:border-[#25d366]/50 hover:bg-[#25d366]/10"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25d366] text-[#031510]">
                <Mail className="h-4 w-4" />
              </span>
              hello@allchat.in
              <ArrowUpRight className="h-4 w-4 opacity-50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </a>
            <div className="mt-7 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`AllChat on ${s.name}`}
                  className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-[#25d366] hover:bg-[#25d366] hover:text-[#031510]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                    <path d={s.d} />
                  </svg>
                  <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-white px-2 py-1 text-[11px] font-medium text-[#031510] opacity-0 transition group-hover:opacity-100">
                    {s.name}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            {cols.map((c) => (
              <div key={c.title}>
                <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#25d366]">{c.title}</h3>
                <ul className="space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        target={l.external ? "_blank" : undefined}
                        rel={l.external ? "noopener noreferrer" : undefined}
                        className="group inline-flex items-center gap-1 text-[14.5px] text-white/60 transition-colors hover:text-white"
                      >
                        <span className="s-link">{l.label}</span>
                        {l.external && <ArrowUpRight className="h-3.5 w-3.5 opacity-40" />}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-center text-[13px] text-white/40 sm:flex-row sm:text-left">
          <div>
            <p>© 2026 The Real Leads, Inc. All rights reserved.</p>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4" /> English (US)
          </div>
        </div>
      </div>
      </div>
    </footer>
  );
}
