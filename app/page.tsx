"use client";

import Link from "next/link";
import { ArrowRight, KeyRound, LayoutDashboard, LifeBuoy } from "lucide-react";
import { BusinessCheck } from "@/components/site/BusinessCheck";
import { GmbDashboardMock } from "@/components/site/gmbMockups";
import { InboxMock } from "@/components/site/mockups";
import { Fit, LineReveal, Marquee, Reveal, SectionHead } from "@/components/site/motion";
import { Products, Together } from "@/components/site/Products";
import { CTABand, FAQList } from "@/components/site/ui";

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section className="s-mesh relative overflow-hidden px-5 pb-20 pt-36 sm:pt-44">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="s-display text-[36px] text-[#06231a] sm:text-5xl lg:text-[64px]">
          <LineReveal first lines={["Get found on Google.", <span key="w" className="text-[#128c7e]">Keep talking on WhatsApp.</span>]} />
        </h1>
        <Reveal first delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-[#4b6358] sm:text-xl">
            Two products for the whole way from the first search to a regular customer. Use one, or both together.
          </p>
          <div className="mx-auto mt-9 flex max-w-sm flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
            <Link href="/allchat" className="s-btn s-btn-primary">AllChat for WhatsApp</Link>
            <Link href="/gmb" className="s-btn g-btn">AllChat GMB for Google</Link>
          </div>
        </Reveal>
      </div>
      <Reveal first delay={0.25} className="mx-auto mt-16 max-w-6xl">
        <Fit size={[1080, 661]}>
          <div className="relative w-[1080px] pb-10 pl-2">
            <div className="w-[860px] pt-14"><GmbDashboardMock /></div>
            <div className="absolute right-0 top-0"><InboxMock /></div>
          </div>
        </Fit>
      </Reveal>
    </section>
  );
}

/* ---------------- Trust ---------------- */
const TRUST = [
  { icon: KeyRound, t: "Your accounts stay yours", d: "You sign in on Meta's and Google's own pages. We never see those passwords." },
  { icon: LayoutDashboard, t: "The right access for everybody", d: "Give each team member an own login, with only the pages they need." },
  { icon: LifeBuoy, t: "People who help you", d: "Our team helps you to get started, Monday to Saturday." },
];

function Trust() {
  return (
    <section className="bg-white px-5 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        {TRUST.map((x) => (
          <div key={x.t}>
            <x.icon className="h-8 w-8 text-[#128c7e]" />
            <h3 className="mt-5 text-xl font-bold">{x.t}</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-[#4b6358]">{x.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Industries ---------------- */
function Industries() {
  const items = [
    { l: "Automotive", e: "🚗", href: "/automotive" },
    { l: "Retail", e: "🛍️" },
    { l: "Healthcare", e: "🩺" },
    { l: "Education", e: "🎓" },
    { l: "Real Estate", e: "🏠" },
    { l: "E-commerce", e: "📦" },
    { l: "Logistics", e: "🚚" },
    { l: "Hospitality", e: "🏨" },
    { l: "Salons & Clinics", e: "💇" },
    { l: "Financial Services", e: "💳" },
    { l: "Professional Services", e: "💼" },
    { l: "Manufacturing", e: "🏭" },
  ];
  return (
    <section className="s-mesh overflow-hidden px-5 py-20 sm:py-28">
      <SectionHead eyebrow="Industries" title={<>Made for businesses <span className="s-grad">that talk to customers.</span></>} />
      <div className="mt-14 space-y-4">
        <Marquee duration={45}>
          {items.slice(0, 6).map((it) => (
            <IndustryPill key={it.l} {...it} />
          ))}
        </Marquee>
        <Marquee duration={45} reverse>
          {items.slice(6).map((it) => (
            <IndustryPill key={it.l} {...it} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
function IndustryPill({ l, e, href }: { l: string; e: string; href?: string }) {
  const inner = (
    <span className="group flex items-center gap-3 whitespace-nowrap rounded-full border border-black/5 bg-white px-6 py-4 text-[17px] font-semibold text-[#06231a] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#25d366]/40 hover:shadow-[0_14px_30px_-16px_rgba(18,140,126,0.6)]">
      <span className="text-2xl transition-transform duration-300 group-hover:scale-125">{e}</span>
      {l}
      {href && <ArrowRight className="h-4 w-4 text-[#25d366]" />}
    </span>
  );
  return href ? <Link href={href}>{inner}</Link> : inner;
}

/* ---------------- Page ---------------- */
const FAQS = [
  { q: "What is the difference between AllChat and AllChat GMB?", a: "AllChat is for WhatsApp: chats, campaigns, chatbots, a shop and appointments. AllChat GMB is for your Google Business Profile: reviews, posts, photos, ranking and bookings from Google." },
  { q: "Do I need both?", a: "No. Each one works alone and has its own plans. With both, booking reminders from AllChat GMB can go out through your AllChat WhatsApp number." },
  { q: "Is it one login for both?", a: "No. Each product has its own dashboard and its own login: app.allchat.in for AllChat and gmb.allchat.in for AllChat GMB." },
  { q: "What does the free business check show?", a: "The public details from Google Maps: rating, number of reviews, phone, website and opening hours, and what is still missing. You need no account." },
  { q: "Who is behind AllChat?", a: "Both products are developed by The Real Leads." },
];

// Not imported from lib/siteLinks: that file loads the database code, which
// cannot run in this browser-side page.
const SITE_URL = "https://www.allchat.in";

// Tells Google the site name and which logo belongs to AllChat.
const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "AllChat",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/allchat-logo.png`,
      email: "hello@allchat.in",
      parentOrganization: { "@type": "Organization", name: "The Real Leads", url: "https://www.therealleads.com/" },
      sameAs: ["https://x.com/allchatofficial", "https://www.linkedin.com/company/132703929/", "https://www.facebook.com/allchatindia", "https://www.instagram.com/allchatofficial/"],
    },
    {
      "@type": "WebSite",
      name: "AllChat",
      url: `${SITE_URL}/`,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <div className="overflow-x-clip text-[#06231a]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
      <Hero />
      <section id="check" className="scroll-mt-24 border-y border-[#e0daf0] bg-[#ebe7f6] px-5 py-20 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="s-display text-3xl text-[#332e49] sm:text-4xl lg:text-[44px]">Check your business on Google</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-[#615c75]">See your rating, your reviews and what is missing on your profile. It is free.</p>
        </Reveal>
        <div className="mt-10"><BusinessCheck /></div>
      </section>
      <Products />
      <Together />
      <Trust />
      <Industries />
      <section className="bg-white px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHead align="left" title="Good to know" sub={<>More in the guides for <Link href="/docs" className="font-semibold text-[#0f766b] underline underline-offset-4">AllChat</Link> and <Link href="/docs/gmb" className="font-semibold text-[#67599c] underline underline-offset-4">AllChat GMB</Link>.</>} />
          <Reveal delay={0.1}>
            <FAQList items={FAQS} />
          </Reveal>
        </div>
      </section>
      <CTABand title={["Not sure where to start?", <span key="w" className="s-grad-light">Ask us.</span>]} sub="Tell us about your business, and we show you what fits." />
    </div>
  );
}
