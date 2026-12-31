"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Info, Mail, Minus, Sparkles } from "lucide-react";
import { EASE, Magnetic, Reveal, SectionHead, SpotCard, Stagger } from "@/components/site/motion";
import { ProductSwitch } from "@/components/site/ProductSwitch";
import { JsonLd, SITE } from "@/components/JsonLd";
import { CTABand, FAQList, PageHero } from "@/components/site/ui";

type Plan = {
  name: string;
  desc: string;
  desc2: string;
  price: string;
  suffix: string;
  button: string;
  features: string[];
  highlighted?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Starter",
    desc: "Ideal for small businesses",
    desc2: "Perfect for businesses getting started with customer communication.",
    price: "₹999",
    suffix: "/ month",
    button: "Get started",
    features: ["1 WhatsApp Business Account", "Shared Team Inbox", "Up to 3 Team Members", "Live Chat", "Message Templates", "Basic Campaigns", "Basic Reports", "Email Support"],
  },
  {
    name: "Growth",
    desc: "Built for growing teams",
    desc2: "Designed for businesses managing higher customer volumes.",
    price: "₹2,999",
    suffix: "/ month",
    button: "Start free trial",
    highlighted: true,
    features: ["Everything in Starter", "Up to 10 Team Members", "Advanced Campaign Management", "Workflow Automation", "Smart Forms", "Reports & Analytics", "Google Sheets Integration", "Priority Email Support"],
  },
  {
    name: "Enterprise",
    desc: "Custom solutions for large organisations",
    desc2: "For businesses needing advanced collaboration, integrations and dedicated support.",
    price: "Custom",
    suffix: "pricing",
    button: "Contact sales",
    features: ["Unlimited Team Members*", "Multiple WhatsApp Numbers", "Advanced User Roles", "API Access", "Webhooks", "Dedicated Account Manager", "Priority Support", "Custom Integrations"],
  },
];

/** The plans with a fixed price, for search engines */
const SCHEMA = {
  "@type": "Service", name: "AllChat", serviceType: "WhatsApp Business platform", url: `${SITE}/pricing`, areaServed: "IN", provider: { "@id": `${SITE}/#organization`, "@type": "Organization", name: "AllChat" },
  offers: PLANS.filter((p) => /\d/.test(p.price)).map((p) => ({ "@type": "Offer", name: p.name, description: p.desc2, url: `${SITE}/pricing`, priceSpecification: { "@type": "UnitPriceSpecification", price: Number(p.price.replace(/\D/g, "")), priceCurrency: "INR", unitText: "month" } })),
};

const COMPARE: [string, boolean | string, boolean | string, boolean | string][] = [
  ["Shared Team Inbox", true, true, true],
  ["Live Chat", true, true, true],
  ["Contacts", true, true, true],
  ["Campaigns", "Basic", "Advanced", "Advanced"],
  ["Automation", false, true, true],
  ["Forms", false, true, true],
  ["Analytics", "Basic", "Advanced", "Advanced"],
  ["Google Sheets Integration", false, true, true],
  ["API Access & Webhooks", false, false, true],
  ["Multiple WhatsApp Numbers", false, false, true],
  ["Priority Support", false, true, true],
];

const FAQS = [
  { q: "Is WhatsApp pricing included?", a: "No. WhatsApp Business Platform conversation charges are set by Meta and billed separately where applicable." },
  { q: "Are AI replies included?", a: "AI replies use AI tokens, which you buy from your AllChat balance from ₹500. ₹500 gives 50 lakh tokens, enough for about 2,400 to 6,400 text replies. Without tokens the AI does not answer." },
  { q: "Can I upgrade later?", a: "Yes. You can upgrade your subscription as your business grows." },
  { q: "Do you offer a free trial?", a: "Please contact our team to learn about current trial availability." },
  { q: "Is onboarding support included?", a: "Yes. Our team provides onboarding help on all plans." },
];

function Cell({ v }: { v: boolean | string }) {
  if (v === true)
    return (
      <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-[#25d366]/15 text-[#128c7e]">
        <Check className="h-4 w-4" />
      </span>
    );
  if (v === false) return <Minus className="mx-auto h-4 w-4 text-black/20" />;
  return <span className="inline-block rounded-full bg-[#ecfdf3] px-2.5 py-1 text-[12px] font-semibold text-[#075e54] sm:px-3 sm:text-[12.5px]">{v}</span>;
}

function PlanCard({ p, i }: { p: Plan; i: number }) {
  const hl = p.highlighted;
  return (
    <Reveal delay={i * 0.1} className="h-full">
      <SpotCard
        tilt
        dark={hl}
        className={`group relative flex h-full flex-col rounded-[28px] p-6 transition-all duration-500 hover:-translate-y-2 sm:rounded-[32px] sm:p-10 ${
          hl ? "s-dark s-shine-border shadow-[0_40px_80px_-30px_rgba(7,94,84,0.8)] lg:-my-6 lg:py-14" : "s-card s-card-hover"
        }`}
      >
        {hl && (
          <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-[#25d366] px-2.5 py-1 text-[11.5px] font-bold text-[#031510] sm:right-6 sm:top-6 sm:px-3 sm:text-[12px]">
            <Sparkles className="h-3.5 w-3.5" /> Recommended
          </span>
        )}
        <h3 className={`text-2xl font-bold ${hl ? "text-white" : "text-[#06231a]"}`}>{p.name}</h3>
        <p className={`mt-1 text-[14px] font-semibold ${hl ? "text-[#25d366]" : "text-[#128c7e]"}`}>{p.desc}</p>
        <p className={`mt-3 text-[14.5px] leading-relaxed ${hl ? "text-white/60" : "text-[#4b6358]"}`}>{p.desc2}</p>
        <div className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1 sm:mt-8">
          <span className={`s-display text-[42px] leading-none sm:text-5xl ${hl ? "text-white" : "text-[#06231a]"}`}>{p.price}</span>
          <span className={hl ? "text-white/50" : "text-[#4b6358]"}>{p.suffix}</span>
        </div>
        <div className={`my-6 h-px sm:my-8 ${hl ? "bg-white/10" : "bg-black/5"}`} />
        <ul className="flex-1 space-y-3">
          {p.features.map((f, j) => (
            <motion.li
              key={f}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + j * 0.04, ease: EASE }}
              className={`flex items-start gap-3 text-[14.5px] sm:text-[15px] ${hl ? "text-white/85" : "text-[#0b3b31]"}`}
            >
              <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${hl ? "bg-[#25d366] text-[#031510]" : "bg-[#25d366]/15 text-[#128c7e]"}`}>
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              {f}
            </motion.li>
          ))}
        </ul>
        <Link href="/contact" className={`s-btn mt-8 w-full sm:mt-10 ${hl ? "s-btn-primary" : "s-btn-dark"} group/btn`}>
          {p.button} <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
        </Link>
      </SpotCard>
    </Reveal>
  );
}

export default function PricingPage() {
  return (
    <div className="overflow-x-clip bg-[#fbfbf8] text-[#06231a]">
      <JsonLd data={SCHEMA} />
      <PageHero
        eyebrow="AllChat pricing"
        lines={["Simple pricing.", <span key="g" className="s-grad">Serious results.</span>]}
        sub="Pick a plan that fits your team today and upgrade as you grow. WhatsApp conversation charges are set by Meta and billed separately."
      >
        <div className="mt-9"><ProductSwitch base="/pricing" current="allchat" /></div>
      </PageHero>

      <section className="px-5 pb-20 sm:pb-28">
        <div className="mx-auto grid max-w-xl grid-cols-1 items-stretch gap-6 lg:max-w-7xl lg:grid-cols-3 lg:gap-6">
          {PLANS.map((p, i) => (
            <PlanCard key={p.name} p={p} i={i} />
          ))}
        </div>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-10 flex max-w-2xl items-start gap-2 text-left text-[13.5px] leading-relaxed text-[#4b6358] sm:items-center sm:justify-center sm:text-center">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#128c7e] sm:mt-0" /> *Subject to fair use. Taxes as applicable. Meta messaging charges are deducted from your balance and shown in Transactions.
          </p>
        </Reveal>
      </section>

      <section className="bg-white px-5 py-20 sm:py-28">
        <SectionHead eyebrow="Compare" title={<>Find the right fit <span className="s-grad">for your team.</span></>} />
        <Reveal delay={0.1} className="mx-auto mt-10 max-w-xl md:hidden">
          <div className="overflow-clip rounded-[24px] border border-black/5 bg-white shadow-[0_30px_60px_-40px_rgba(7,94,84,0.5)]">
            <div className="sticky top-[72px] z-10 grid grid-cols-3 border-b border-black/5 bg-[#f6faf8]/95 px-3 py-3 text-center text-[13px] font-bold backdrop-blur">
              {["Starter", "Growth", "Enterprise"].map((h) => (
                <span key={h} className={h === "Growth" ? "text-[#128c7e]" : "text-[#06231a]"}>
                  {h}
                </span>
              ))}
            </div>
            {COMPARE.map(([f, a, b, c]) => (
              <div key={f} className="border-b border-black/5 px-3 py-3.5 last:border-0">
                <div className="mb-2.5 text-[14px] font-semibold text-[#06231a]">{f}</div>
                <div className="grid grid-cols-3 items-center text-center">
                  <div><Cell v={a} /></div>
                  <div className="rounded-lg bg-[#25d366]/[0.06] py-1"><Cell v={b} /></div>
                  <div><Cell v={c} /></div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-14 hidden max-w-5xl md:block">
          <div className="overflow-hidden rounded-[28px] border border-black/5 bg-white shadow-[0_30px_60px_-40px_rgba(7,94,84,0.5)]">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-black/5 bg-[#f6faf8]">
                  <th className="p-5 text-[13px] font-bold uppercase tracking-wider text-[#4b6358] lg:p-6">Feature</th>
                  {["Starter", "Growth", "Enterprise"].map((h) => (
                    <th key={h} className={`p-5 text-center text-[15px] font-bold lg:p-6 ${h === "Growth" ? "text-[#128c7e]" : "text-[#06231a]"}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([f, a, b, c]) => (
                  <tr key={f} className="border-b border-black/5 transition-colors last:border-0 hover:bg-[#f3fcf6]">
                    <td className="p-5 pl-6 text-[15px] font-medium text-[#06231a]">{f}</td>
                    <td className="p-5 text-center"><Cell v={a} /></td>
                    <td className="bg-[#25d366]/[0.04] p-5 text-center"><Cell v={b} /></td>
                    <td className="p-5 text-center"><Cell v={c} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-5 md:max-w-7xl md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <Reveal>
            <SpotCard className="s-card s-card-hover h-full p-6 sm:p-8">
              <h3 className="text-xl font-bold">Included in every plan</h3>
              <Stagger className="mt-6 space-y-3" gap={0.05}>
                {["Secure login", "Shared team inbox", "Message templates", "Campaign dashboard", "User management", "Regular platform updates", "Email support"].map((x) => (
                  <div key={x} className="flex items-center gap-3 text-[15px] text-[#0b3b31]">
                    <Check className="h-4 w-4 text-[#25d366]" /> {x}
                  </div>
                ))}
              </Stagger>
            </SpotCard>
          </Reveal>
          <Reveal delay={0.1}>
            <SpotCard className="s-card s-card-hover h-full p-6 sm:p-8">
              <h3 className="text-xl font-bold">Additional charges</h3>
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#4b6358]">
                <p>WhatsApp Business Platform conversation charges are set by Meta and may apply separately.</p>
                <p>Third-party integrations or custom development, if requested, may cost extra.</p>
                <p>Applicable taxes are charged as per local regulations.</p>
              </div>
            </SpotCard>
          </Reveal>
          <Reveal delay={0.2} className="md:col-span-2 lg:col-span-1">
            <SpotCard dark className="s-dark h-full rounded-[28px] p-6 sm:p-8">
              <h3 className="text-xl font-bold">Need a custom plan?</h3>
              <p className="mt-3 text-[15px] text-white/60">We&apos;ll design a plan around your teams, volumes and integrations.</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Enterprise deployment", "Multi-team setup", "API integration", "Custom workflows", "Dedicated support"].map((x) => (
                  <span key={x} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[12.5px] text-white/80">
                    {x}
                  </span>
                ))}
              </div>
              <Magnetic className="mt-8 w-full sm:w-auto">
                <a href="mailto:hello@allchat.in" className="s-btn s-btn-white w-full sm:w-auto">
                  <Mail className="h-4 w-4" /> hello@allchat.in
                </a>
              </Magnetic>
            </SpotCard>
          </Reveal>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl">
          <SectionHead eyebrow="FAQ" title="Pricing questions" />
          <Reveal delay={0.1} className="mt-12">
            <FAQList items={FAQS} />
          </Reveal>
        </div>
      </section>

      <CTABand title={["Start talking to customers", <span key="g" className="s-grad-light">the smart way.</span>]} />
    </div>
  );
}
