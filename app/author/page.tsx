"use client";

import Link from "next/link";
import { BadgeCheck, BookOpenCheck, ClipboardCheck, Lightbulb, Mail, PenLine, RefreshCw, Search, Users } from "lucide-react";
import { Eyebrow, Reveal, SectionHead, SpotCard, Stagger, WordReveal } from "@/components/site/motion";
import { CTABand, PageHero } from "@/components/site/ui";

const TEAM = [
  {
    icon: PenLine,
    t: "Content writers",
    d: "Our writers turn real customer questions into clear, practical guides on WhatsApp marketing, automation and support.",
  },
  {
    icon: BookOpenCheck,
    t: "Editors",
    d: "Editors check every draft for accuracy, clarity and tone, so each article is easy to read and easy to act on.",
  },
  {
    icon: Lightbulb,
    t: "Product specialists",
    d: "People who build and support AllChat every day review technical details on the WhatsApp Business API, templates and pricing.",
  },
  {
    icon: Search,
    t: "Research & SEO",
    d: "Researchers follow Meta's official documentation and policy updates, and make sure each topic answers what readers search for.",
  },
];

const PROCESS = [
  { icon: Search, t: "Research", d: "Every topic starts from questions our customers and support team hear, checked against Meta's official documentation." },
  { icon: PenLine, t: "Write", d: "A writer drafts the guide with step-by-step instructions, real examples and screenshots where they help." },
  { icon: ClipboardCheck, t: "Review", d: "An editor and a product specialist review the draft for accuracy before anything is published." },
  { icon: RefreshCw, t: "Update", d: "WhatsApp rules and pricing change often, so we revisit published articles and update them when they do." },
];

const TOPICS = [
  "WhatsApp Business API",
  "WhatsApp pricing",
  "Broadcast campaigns",
  "Chatbots & AI agents",
  "Message templates",
  "Team inbox",
  "Drip sequences",
  "WhatsApp commerce",
  "Appointment booking",
  "Customer support",
  "Lead generation",
  "Industry playbooks",
];

const STANDARDS = [
  "We write for business owners and teams, in plain language.",
  "Facts about WhatsApp and Meta are checked against official sources.",
  "Every article is reviewed by at least one person other than its writer.",
  "We correct mistakes quickly and update articles when things change.",
  "We clearly say when we are describing AllChat's own features.",
];

export default function AuthorPage() {
  return (
    <div className="overflow-x-clip bg-[#fbfbf8] text-[#06231a]">
      <PageHero
        eyebrow="Author"
        lines={["AllChat", <span key="g" className="s-grad">Editorial Team.</span>]}
        sub="The articles on the AllChat blog are written by a team, not a single person. Content writers, editors and WhatsApp Business specialists work together to research, write and review every guide we publish."
      />

      <section className="s-dark relative overflow-hidden px-5 py-24 sm:py-40">
        <div className="s-grid-dark s-mask-fade pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-5xl">
          <Eyebrow dark>Who we are</Eyebrow>
          <WordReveal
            className="s-display text-2xl leading-[1.4] text-white sm:text-4xl lg:text-[42px]"
            text="We are the writers, editors and product people behind AllChat. Our goal is simple: help businesses use WhatsApp to sell more, support customers better and save time, with guides that are accurate, practical and easy to follow."
          />
        </div>
      </section>

      <section className="px-5 py-20 sm:py-28">
        <SectionHead
          eyebrow="The team"
          title={<>Many hands, <span className="s-grad">one standard.</span></>}
          sub="Each article is the work of several people, each bringing their own expertise."
        />
        <Stagger className="mx-auto mt-16 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.06}>
          {TEAM.map((c) => (
            <SpotCard key={c.t} className="s-card s-card-hover group h-full p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25d366] text-white transition-transform duration-500 group-hover:scale-110">
                <c.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-lg font-bold">{c.t}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#4b6358]">{c.d}</p>
            </SpotCard>
          ))}
        </Stagger>
      </section>

      <section className="bg-white px-5 py-20 sm:py-28">
        <SectionHead
          eyebrow="How we write"
          title={<>From question <span className="s-grad">to guide.</span></>}
          sub="Every article on our blog goes through the same four steps."
        />
        <Stagger className="mx-auto mt-16 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4" gap={0.05}>
          {PROCESS.map((s, i) => (
            <SpotCard key={s.t} className="s-card s-card-hover group h-full p-7">
              <div className="flex items-center justify-between">
                <div className="s-display text-3xl text-[#25d366]/40 transition-colors duration-500 group-hover:text-[#25d366]">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <s.icon className="h-6 w-6 text-[#128c7e]" />
              </div>
              <h3 className="mt-5 text-lg font-bold">{s.t}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#4b6358]">{s.d}</p>
            </SpotCard>
          ))}
        </Stagger>
      </section>

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-2">
          <div>
            <SectionHead
              align="left"
              eyebrow="What we write about"
              title={<>Everything <span className="s-grad">WhatsApp Business.</span></>}
              sub="Our team covers the topics businesses ask us about most."
            />
            <Stagger className="mt-10 flex flex-wrap gap-3" gap={0.03}>
              {TOPICS.map((t) => (
                <span
                  key={t}
                  className="inline-flex rounded-full border border-black/5 bg-white px-5 py-2.5 text-[14px] font-semibold text-[#06231a] transition hover:-translate-y-0.5 hover:border-[#25d366]/50"
                >
                  {t}
                </span>
              ))}
            </Stagger>
          </div>

          <Reveal delay={0.1}>
            <SpotCard tilt dark className="s-dark h-full rounded-[28px] p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#075e54]">
                <BadgeCheck className="h-7 w-7" />
              </span>
              <h2 className="s-display mt-8 text-3xl text-white">Our editorial standards</h2>
              <ul className="mt-6 space-y-4">
                {STANDARDS.map((s) => (
                  <li key={s} className="flex gap-3 text-[16px] leading-relaxed text-white/70">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#25d366]" />
                    {s}
                  </li>
                ))}
              </ul>
            </SpotCard>
          </Reveal>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <Reveal>
            <SpotCard className="s-card s-card-hover h-full p-9">
              <Users className="h-8 w-8 text-[#128c7e]" />
              <h3 className="mt-5 text-2xl font-bold">Read our articles</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#4b6358]">
                Guides, tips and playbooks from the team on getting more out of WhatsApp for your business.
              </p>
              <Link href="/blog" className="mt-6 inline-flex items-center gap-2 font-semibold text-[#075e54] hover:text-[#25d366]">
                Visit the blog <span aria-hidden="true">→</span>
              </Link>
            </SpotCard>
          </Reveal>
          <Reveal delay={0.08}>
            <SpotCard className="s-card s-card-hover h-full p-9">
              <Mail className="h-8 w-8 text-[#128c7e]" />
              <h3 className="mt-5 text-2xl font-bold">Contact the team</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#4b6358]">
                Spotted a mistake, have a topic you want covered, or a question about an article? Write to us.
              </p>
              <a href="mailto:hello@allchat.in" className="mt-6 inline-flex items-center gap-2 font-semibold text-[#075e54] hover:text-[#25d366]">
                hello@allchat.in <span aria-hidden="true">→</span>
              </a>
            </SpotCard>
          </Reveal>
        </div>
      </section>

      <CTABand
        title={["Put our guides", <span key="g" className="s-grad-light">into practice.</span>]}
        sub="Try AllChat and run your WhatsApp campaigns, chatbots and team inbox from one place."
      />
    </div>
  );
}
