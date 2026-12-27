"use client";

import { Blocks, Eye, LayoutDashboard, Mail, ShieldCheck, Target } from "lucide-react";
import { Eyebrow, Marquee, Reveal, SectionHead, SpotCard, Stagger, WordReveal } from "@/components/site/motion";
import { CTABand, PageHero } from "@/components/site/ui";

const WHAT_WE_DO = [
  "Connect their own WhatsApp Business Accounts with Meta Embedded Signup.",
  "Manage customer conversations through a shared team inbox.",
  "Collaborate with chat assignment, transfers and internal notes.",
  "Automate repetitive conversations with workflows and an AI agent.",
  "Run campaigns and drip sequences that reach customers at the right time.",
  "Sell through a WhatsApp shop and take bookings in chat.",
  "Track leads, appointments and team performance with reports.",
  "Look after reviews, posts and ranking on Google with AllChat GMB.",
];

const VALUES = [
  "Centralised communication",
  "Shared team inbox",
  "Workflow automation",
  "Team collaboration",
  "Reporting & analytics",
  "Scalable architecture",
  "Secure onboarding",
  "Reliable performance",
  "Business-focused design",
  "Easy-to-use interface",
  "Continuous improvement",
];

const INDUSTRIES = ["Automotive", "Retail", "Healthcare", "Education", "Financial Services", "Real Estate", "Hospitality", "Logistics", "Professional Services", "E-commerce", "Manufacturing", "Support Centres"];

export default function AboutPage() {
  return (
    <div className="overflow-x-clip bg-[#fbfbf8] text-[#06231a]">
      <PageHero
        eyebrow="About AllChat"
        lines={["Business communication.", <span key="g" className="s-grad">Simplified.</span>]}
        sub="AllChat is a modern business communication platform developed and operated by The Real Leads. We help businesses manage conversations, automate workflows and collaborate as a team on the WhatsApp Business Platform. With AllChat GMB, we also help them look after their Google Business Profile."
      />

      <section className="s-dark relative overflow-hidden px-5 py-24 sm:py-40">
        <div className="s-grid-dark s-mask-fade pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-5xl">
          <Eyebrow dark>Our story</Eyebrow>
          <WordReveal
            className="s-display text-2xl leading-[1.4] text-white sm:text-4xl lg:text-[42px]"
            text="Businesses talk to customers everywhere, and conversations get lost, replies get slow and work gets repeated. We built AllChat so every team can answer faster, automate the busywork and keep complete control of their customer conversations."
          />
        </div>
      </section>

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <Reveal>
            <SpotCard tilt className="s-card s-card-hover h-full p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25d366] text-white">
                <Target className="h-7 w-7" />
              </span>
              <h2 className="s-display mt-8 text-3xl">Our mission</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-[#4b6358]">
                To give businesses secure, reliable and intelligent communication tools that simplify customer engagement while supporting responsible use of messaging. Every feature we build is designed for productivity, security and ease of use.
              </p>
            </SpotCard>
          </Reveal>
          <Reveal delay={0.1}>
            <SpotCard tilt dark className="s-dark h-full rounded-[28px] p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#075e54]">
                <Eye className="h-7 w-7" />
              </span>
              <h2 className="s-display mt-8 text-3xl text-white">Our vision</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-white/60">
                A future where businesses of every size talk to customers effortlessly through modern, scalable messaging, and where AllChat is the platform they trust to build stronger customer relationships.
              </p>
            </SpotCard>
          </Reveal>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:py-28">
        <SectionHead eyebrow="What we do" title={<>A complete <span className="s-grad">communication suite.</span></>} sub="AllChat helps organisations:" />
        <Stagger className="mx-auto mt-16 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4" gap={0.05}>
          {WHAT_WE_DO.map((t, i) => (
            <SpotCard key={t} className="s-card s-card-hover group h-full p-7">
              <div className="s-display text-3xl text-[#25d366]/40 transition-colors duration-500 group-hover:text-[#25d366]">{String(i + 1).padStart(2, "0")}</div>
              <p className="mt-5 text-[15.5px] font-medium leading-relaxed text-[#0b3b31]">{t}</p>
            </SpotCard>
          ))}
        </Stagger>
      </section>

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <SectionHead
            align="left"
            eyebrow="Our platform"
            title={<>One workspace. <span className="s-grad">Every tool.</span></>}
            sub="Organise conversations, assign chats, automate workflows and see performance, all from a single dashboard. A modular design lets each business switch on what it needs while keeping one consistent experience."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { icon: LayoutDashboard, t: "Unified dashboard", d: "Chats, campaigns, leads, orders and bookings in one place." },
              { icon: Blocks, t: "Modular by design", d: "Adopt features as your operations grow." },
              { icon: ShieldCheck, t: "Secure onboarding", d: "Official Meta Embedded Signup, no shared passwords." },
              { icon: Mail, t: "Human support", d: "Real people help you onboard on every plan." },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.08}>
                <SpotCard className="s-card s-card-hover group h-full p-7">
                  <c.icon className="h-8 w-8 text-[#128c7e] transition-transform duration-500 group-hover:scale-110" />
                  <h3 className="mt-5 text-lg font-bold">{c.t}</h3>
                  <p className="mt-1.5 text-[14.5px] text-[#4b6358]">{c.d}</p>
                </SpotCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="px-5">
          <SectionHead eyebrow="Industries" title={<>Built for <span className="s-grad">every business.</span></>} />
        </div>
        <div className="mt-14">
          <Marquee duration={40}>
            {INDUSTRIES.map((n) => (
              <span key={n} className="whitespace-nowrap rounded-full border border-black/5 bg-[#f6faf8] px-6 py-3.5 text-[16px] font-semibold text-[#06231a] transition hover:-translate-y-1 hover:border-[#25d366]/50 hover:bg-white">
                {n}
              </span>
            ))}
          </Marquee>
        </div>
        <div className="mx-auto mt-20 max-w-5xl px-5">
          <Reveal>
            <h3 className="mb-8 text-center text-2xl font-bold">Why businesses choose AllChat</h3>
          </Reveal>
          <Stagger className="flex flex-wrap justify-center gap-3" gap={0.03}>
            {VALUES.map((v) => (
              <span key={v} className="inline-flex rounded-full bg-[#06231a] px-5 py-2.5 text-[14px] font-medium text-white transition hover:bg-[#25d366] hover:text-[#031510]">
                {v}
              </span>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABand title={["Let's build better", <span key="g" className="s-grad-light">conversations together.</span>]} sub="Questions about AllChat or The Real Leads? We'd love to hear from you." />
    </div>
  );
}
