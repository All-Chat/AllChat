"use client";

import type { ComponentType, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import { BusinessCheck } from "@/components/site/BusinessCheck";
import { CustomersMock, FlowMock, GmbDashboardMock, ProfileMock, RankMock, ReviewMock } from "@/components/site/gmbMockups";
import { GmbPlans } from "@/components/site/GmbPlans";
import { Fit, Reveal } from "@/components/site/motion";
import { GMB_SIGNUP_URL, GmbIcon } from "@/components/site/ui";
import type { Offer } from "@/lib/gmbOffer";

const ROWS: { title: string; body: string; points: string[]; Visual: ComponentType; doc: string }[] = [
  {
    title: "Answer every review, also on busy days.",
    body: "New reviews show up at the bell. Answer with a ready text, or let AI write one that you check before it goes to Google.",
    points: ["Ready answers with the customer's name", "AI answers with your own Gemini or OpenAI key", "QR poster and small cards that ask for reviews", "A box with your reviews for your website"],
    Visual: ReviewMock,
    doc: "reviews",
  },
  {
    title: "Keep your profile fresh and correct.",
    body: "Change your hours, phone, services and photos in one place. Plan posts in a calendar, and hear about it when somebody else changes your details.",
    points: ["Holidays and special hours", "Posts and offers, sent now or later", "Services, food menu and photos", "Change many businesses at once"],
    Visual: ProfileMock,
    doc: "edit-details",
  },
  {
    title: "See where you show up on Google Maps.",
    body: "A customer two streets away can see another list than you do. The ranking map shows your place at different points around your business.",
    points: ["Ranking map for your search words", "Compare with businesses nearby", "Watch your competitors", "Ask AI search if it names you"],
    Visual: RankMock,
    doc: "ranking",
  },
  {
    title: "Let the routine work run by itself.",
    body: "Drag the steps into a picture: thank happy customers, get an alert for unhappy ones, post when your page was quiet for too long.",
    points: ["Starts with a review, a time or a falling rating", "Yes and no paths", "Test it without sending anything", "Sends to AllChat, n8n and other apps"],
    Visual: FlowMock,
    doc: "gmb-workflows",
  },
  {
    title: "Turn a search into a booking.",
    body: "Put a Book button on Google, take the payment and answer questions. Messages, bookings and customers stay together.",
    points: ["Your own booking page", "Payments go straight to your Razorpay", "Reminders on WhatsApp with AllChat", "One inbox for forms, bookings and reviews"],
    Visual: CustomersMock,
    doc: "gmb-bookings",
  },
];

const ALL: [string, string[]][] = [
  ["Your business", ["Edit details", "Add a new business", "Products and services", "Reviews", "Posts and calendar", "Photos", "People who manage it", "Change alarm", "Change many at once"]],
  ["Your customers", ["Inbox", "Customer list with tags", "Booking page", "Payment links", "Feedback form", "WhatsApp reminders"]],
  ["Grow", ["Workflows", "Improve my rating", "Review poster with QR code", "Reviews on my website", "Help with Google ads", "Monthly report"]],
  ["Be found", ["Views, calls and directions", "Ranking map", "Compare nearby", "AI search check", "Website check", "Citations on other sites"]],
];

const STEPS = [
  ["Make your account", "Write your name, email and business."],
  ["Connect Google", "Sign in with the Google account that manages your business, and allow the access."],
  ["Choose your businesses", "Take one shop or many branches. You can change this later."],
];

const FAQS: [string, string][] = [
  ["Do I need a Google Business Profile first?", "No. You can add a new business from AllChat GMB. Google then asks you to confirm that it is yours."],
  ["Do you get my Google password?", "No. You sign in on Google's own page and allow the access there. You can take it back at any time in your Google account."],
  ["Can I manage several branches?", "Yes. All businesses are in one list, and you can change holidays and other details for many at once. The number depends on your plan."],
  ["Do the AI answers cost extra?", "You connect your own Gemini or OpenAI key, and pay that company for what you use. Ready answers and workflows work without a key."],
  ["Does it promise me the first place on Google?", "Nobody can promise that. AllChat GMB shows where you are, what is missing, and helps you to keep your profile complete and your reviews answered."],
  ["What does the free check show?", "Public details from Google Maps: rating, reviews, phone, website and opening hours. Nothing is changed on your profile."],
];

function Head({ title, sub }: { title: ReactNode; sub?: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <h2 className="s-display text-3xl text-[#332e49] sm:text-4xl lg:text-[44px]">{title}</h2>
      {sub && <p className="mt-4 text-[17px] leading-relaxed text-[#615c75]">{sub}</p>}
    </Reveal>
  );
}

export default function GmbPage({ offer }: { offer: Offer | null }) {
  const start = offer?.freeDays ? `Start ${offer.freeDays} free days` : "Get started";
  return (
    <div className="overflow-x-clip bg-[#fbfafd] text-[#332e49]">
      <section className="g-mist px-5 pb-20 pt-36 sm:pt-44">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <p className="flex items-center gap-2.5 text-[15px] font-semibold text-[#67599c]"><GmbIcon className="h-9 w-9" /> AllChat GMB</p>
            <h1 className="s-display mt-4 text-[38px] text-[#332e49] sm:text-5xl lg:text-[58px]">Your Google business, looked after.</h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-[#615c75] sm:text-lg">
              Reviews, posts, photos, ranking, bookings and payments for your Google Business Profile, in one calm dashboard.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={GMB_SIGNUP_URL} className="s-btn g-btn">{start} <ArrowRight className="h-4 w-4" /></a>
              <a href="#check" className="s-btn g-btn-ghost">Check my business</a>
            </div>
          </div>
          <Reveal first delay={0.1}><GmbDashboardMock /></Reveal>
        </div>
      </section>

      <section id="check" className="scroll-mt-24 border-y border-[#e8e5f0] bg-[#ebe7f6] px-5 py-20 sm:py-24">
        <Head title="How does your business look on Google?" sub="Search for it and see your rating, your reviews and what is missing." />
        <div className="mt-10"><BusinessCheck /></div>
      </section>

      <section className="px-5 py-12 sm:py-16">
        {ROWS.map((r, i) => (
          <div key={r.title} className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-20">
            <Reveal className={`min-w-0 ${i % 2 ? "lg:order-2" : ""}`}>
              <h2 className="s-display text-3xl text-[#332e49] sm:text-[38px]">{r.title}</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-[#615c75]">{r.body}</p>
              <ul className="mt-6 space-y-3">
                {r.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[15.5px] text-[#4a4560]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#67599c]" strokeWidth={3} /> {p}
                  </li>
                ))}
              </ul>
              <Link href={`/docs/gmb#${r.doc}`} className="group mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-[#67599c]">
                <span className="s-link">Read the guide</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
            <Reveal delay={0.1} className={`min-w-0 rounded-[28px] bg-[#f1eef9] px-4 py-10 sm:p-12 ${i % 2 ? "lg:order-1" : ""}`}>
              <Fit><r.Visual /></Fit>
            </Reveal>
          </div>
        ))}
      </section>

      <section id="features" className="scroll-mt-24 border-y border-[#e8e5f0] bg-white px-5 py-20 sm:py-28">
        <Head title="Everything in AllChat GMB" />
        <div className="mx-auto mt-14 grid max-w-6xl gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {ALL.map(([title, items]) => (
            <Reveal key={title}>
              <h3 className="border-b-2 border-[#c5bae3] pb-3 text-lg font-bold">{title}</h3>
              <ul className="mt-4 space-y-3 text-[15px] text-[#615c75]">
                {items.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-5 py-20 sm:py-28">
        <Head title="Ready in three steps" />
        <ol className="mx-auto mt-14 grid max-w-6xl gap-5 md:grid-cols-3">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="g-card p-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eeeaf8] font-bold text-[#51457e]">{i + 1}</span>
              <h3 className="mt-5 text-xl font-bold">{t}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-[#615c75]">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {offer && offer.plans.length > 0 && (
        <section id="pricing" className="g-mist scroll-mt-24 px-5 py-20 sm:py-28">
          <Head title="Plans for one shop or many" sub={offer.freeDays ? `Try it for ${offer.freeDays} days for free, then choose your plan.` : undefined} />
          <div className="mt-14"><GmbPlans offer={offer} /></div>
          <p className="mt-6 text-center"><Link href="/pricing/gmb" className="text-[15px] font-semibold text-[#67599c] underline underline-offset-4">Compare all plans</Link></p>
        </section>
      )}

      <section className="border-t border-[#e8e5f0] bg-white px-5 py-20 sm:py-28">
        <Head title="Questions about AllChat GMB" />
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-[#e5e2ee] border-y border-[#e5e2ee]">
          {FAQS.map(([q, a]) => (
            <details key={q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {q} <Plus className="h-5 w-5 shrink-0 text-[#67599c] transition-transform group-open:rotate-45" />
              </summary>
              <p className="pb-6 text-[16px] leading-relaxed text-[#615c75]">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 sm:pb-24">
        <div className="mx-auto max-w-6xl rounded-[32px] bg-[#3d3462] px-6 py-16 text-center text-white sm:py-24">
          <h2 className="s-display text-3xl sm:text-5xl">Give your Google page some care.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/75">Connect your business and answer your first review today.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={GMB_SIGNUP_URL} className="s-btn bg-white text-[#51457e] hover:-translate-y-0.5">{start} <ArrowRight className="h-4 w-4" /></a>
            <Link href="/contact" className="s-btn s-btn-outline-white">Talk to us</Link>
          </div>
        </div>
        <p className="mt-6 text-center text-[13px] text-[#615c75]">Google, Google Maps and Google Business Profile are trademarks of Google LLC. AllChat GMB is not made by Google.</p>
      </section>
    </div>
  );
}
