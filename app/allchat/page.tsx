"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  ClipboardList,
  Code2,
  FileSpreadsheet,
  Inbox,
  KeyRound,
  Kanban,
  Lock,
  ShieldCheck,
  Sparkles,
  Tags,
  UserMinus,
  Users,
  Webhook,
} from "lucide-react";
import {
  Counter,
  EASE,
  Eyebrow,
  HorizontalScroll,
  LineReveal,
  Magnetic,
  Marquee,
  Reveal,
  SectionHead,
  SpotCard,
  StickyStory,
  WordReveal,
  useLite,
} from "@/components/site/motion";
import { CTABand, FAQList } from "@/components/site/ui";
import {
  AIAgentMock,
  AppointmentMock,
  CampaignMock,
  DashboardMock,
  DripMock,
  InboxMock,
  ShopMock,
  WorkflowMock,
} from "@/components/site/mockups";

/* ---------------- Hero with scroll-tilt dashboard ---------------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const lite = useLite();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [lite ? 0 : 28, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [lite ? 1 : 0.86, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -40]);
  const textY = useTransform(scrollYProgress, [0, 0.4], [0, -80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  return (
    <section ref={ref} className="s-mesh relative overflow-hidden pb-24 pt-36 sm:pt-44">
      <div className="s-grid s-mask-fade pointer-events-none absolute inset-0" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-[#25d366]/25 blur-[120px]"
        animate={{ x: [0, 80, 0], y: [0, 50, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-32 h-[460px] w-[460px] rounded-full bg-[#128c7e]/25 blur-[120px]"
        animate={{ x: [0, -70, 0], y: [0, -40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative mx-auto max-w-5xl px-5 text-center">
        <Reveal first>
          <Link href="/docs" className="group inline-flex">
            <Eyebrow>
              <span className="sm:hidden">New: AI Agent with voice notes</span>
              <span className="hidden sm:inline">New: AI Agent with voice notes, and one number for phone & AllChat</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Eyebrow>
          </Link>
        </Reveal>
        <h1 className="s-display text-[32px] leading-[1.15] text-[#06231a] min-[400px]:text-[36px] sm:text-5xl lg:text-[64px]">
          <LineReveal first lines={["Every conversation.", <span key="g" className="text-[#128c7e]">One WhatsApp platform.</span>]} />
        </h1>
        <Reveal first delay={0.3}>
          <p className="mx-auto mt-7 max-w-2xl text-[17px] leading-relaxed text-[#4b6358] sm:text-xl">
            Live chat, campaigns, drip sequences, AI agents, chatbots, a WhatsApp shop and appointment booking. AllChat runs your whole customer journey on the official WhatsApp Business Platform.
          </p>
        </Reveal>
        <Reveal first delay={0.4}>
          <div className="mx-auto mt-10 flex max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center">
            <Magnetic className="w-full sm:w-auto">
              <Link href="/contact" className="s-btn s-btn-primary group w-full sm:w-auto">
                Start free <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <Link href="/features" className="s-btn s-btn-ghost w-full sm:w-auto">
                Explore features
              </Link>
            </Magnetic>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-[#4b6358]">
            {["Official Meta Cloud API", "Embedded Signup in minutes", "No credentials shared"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#25d366]" /> {t}
              </span>
            ))}
          </div>
        </Reveal>
      </motion.div>

      <div className="relative mx-auto mt-16 max-w-6xl px-4 [perspective:1400px] sm:px-6">
        <motion.div
          initial={{ y: 80 }}
          animate={{ y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: EASE }}
        >
          <motion.div style={{ rotateX, scale, y, transformOrigin: "center top" }}>
            <DashboardMock />
          </motion.div>
        </motion.div>
        <div aria-hidden className="pointer-events-none absolute inset-x-10 -bottom-10 h-40 rounded-full bg-[#25d366]/25 blur-[80px]" />
      </div>
    </section>
  );
}

/* ---------------- Ticker ---------------- */
const TICKER = [
  "Live Chat",
  "Team Inbox",
  "Template Builder",
  "Bulk Campaigns",
  "Drip Campaigns",
  "Workflow Builder",
  "AI Agent",
  "WhatsApp Shop",
  "Razorpay Payments",
  "Lead Pipeline",
  "Appointments",
  "Forms",
  "Google Sheets Sync",
  "REST API",
  "Webhooks",
  "Zapier · Make · Pabbly · n8n",
];

function Ticker() {
  return (
    <section className="border-y border-black/5 bg-white py-7">
      <Marquee duration={50}>
        {TICKER.map((t) => (
          <span key={t} className="flex items-center gap-4 whitespace-nowrap text-lg font-semibold text-[#06231a]/70">
            {t}
            <Sparkles className="h-4 w-4 text-[#25d366]" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}

/* ---------------- Statement ---------------- */
function Statement() {
  return (
    <section className="s-dark relative overflow-hidden px-5 py-24 sm:py-44">
      <div className="s-grid-dark s-mask-fade pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-5xl">
        <Eyebrow dark>Why AllChat</Eyebrow>
        <WordReveal
          className="s-display text-2xl leading-[1.4] text-white sm:text-4xl lg:text-[42px]"
          dim={0.14}
          text="Your customers already live on WhatsApp. AllChat gives your whole team one place to answer them, sell to them, remind them and grow with them, automatically."
        />
      </div>
    </section>
  );
}

/* ---------------- Sticky product story ---------------- */
const CHAPTERS = [
  {
    eyebrow: "Live Chat & Team Inbox",
    title: "One inbox. Your whole team.",
    body: "Every WhatsApp conversation lands in a shared inbox. Assign chats, transfer them between agents, leave internal notes and reply with media or approved templates.",
    points: ["Auto-assignment", "Chat transfer", "Internal notes", "Full history"],
  },
  {
    eyebrow: "Campaigns",
    title: "Broadcast to thousands. Track every tick.",
    body: "Send Meta-approved templates to a tag, an Excel/CSV upload or a pasted list. Schedule, pause, resume and see delivered, read, replied and failed for every number.",
    points: ["Schedule & pause", "Excel / CSV audiences", "Reply tracking", "Sheet reports"],
  },
  {
    eyebrow: "Drip Campaigns",
    title: "Follow-ups that never forget.",
    body: "Build multi-step sequences with delays in minutes, hours or days and a set send time. Enrol contacts by tag or spreadsheet and AllChat sends each step on time.",
    points: ["Multi-step sequences", "Send-time control", "Enrol by tag or sheet", "Step-level reports"],
  },
  {
    eyebrow: "Workflow Builder",
    title: "Chatbots, drawn not coded.",
    body: "Drag messages, buttons, delays, inactivity timers, tags, forms and appointment booking onto a canvas. Trigger on keywords and export or import flows as JSON.",
    points: ["Keyword triggers", "Buttons & lists", "Inactivity timers", "Import / export"],
  },
  {
    eyebrow: "AI Agent",
    title: "An AI teammate that never sleeps.",
    body: "Describe your business once and the AI Agent answers questions on WhatsApp, Instagram and Facebook. It learns from your PDF or website, listens to voice notes and speaks English, Hindi and Hinglish.",
    points: ["Learns from PDF & website", "English, Hindi & Hinglish", "Listens to voice notes", "Fallback message"],
  },
  {
    eyebrow: "WhatsApp Shop",
    title: "From catalogue to checkout in chat.",
    body: "Add products, categories and catalogues, sync them to Meta, and take orders on WhatsApp. Collect payment by Razorpay link or COD and update order status in a click.",
    points: ["Meta catalogue sync", "Razorpay & COD", "Order tracking", "Product messages"],
  },
  {
    eyebrow: "Appointments",
    title: "Bookings and reminders on autopilot.",
    body: "Customers pick a date and slot right inside WhatsApp. Block busy days, send reminders before and feedback after, and wish customers on their birthdays.",
    points: ["Slot booking", "Busy days", "Auto reminders", "Birthday wishes"],
  },
];

const VISUALS = [InboxMock, CampaignMock, DripMock, WorkflowMock, AIAgentMock, ShopMock, AppointmentMock];

function ProductStory() {
  return (
    <section className="relative bg-[#fbfbf8] pt-28">
      <SectionHead
        eyebrow="The platform"
        title={
          <>
            Everything WhatsApp can do <br className="hidden sm:block" />
            <span className="s-grad">for your business.</span>
          </>
        }
        sub="Scroll through the seven modules your team will use every day."
      />
      <StickyStory
        chapters={CHAPTERS}
        visual={(i) => {
          const V = VISUALS[i];
          return (
            <div className="flex justify-center">
              <V />
            </div>
          );
        }}
      />
    </section>
  );
}

/* ---------------- Horizontal "also included" ---------------- */
const MORE = [
  { icon: Kanban, t: "Lead Pipeline", d: "Kanban stages from New to Won, follow-up activities, reminders and exportable lead-type reports." },
  { icon: ClipboardList, t: "WhatsApp Forms", d: "Ask questions one by one inside chat: text, email, number, choices. Responses land in AllChat and Sheets." },
  { icon: FileSpreadsheet, t: "Google Sheets Sync", d: "Run campaigns straight from a sheet on a timer and push message-level reports back to it." },
  { icon: Tags, t: "Tags & Segments", d: "Tag contacts by hand or automatically from workflows, then target campaigns and drips by tag." },
  { icon: UserMinus, t: "Opt-out Management", d: "Customers who opt out are saved and skipped automatically by future sends." },
  { icon: Users, t: "Team & Roles", d: "Create sub-users with their own logins, permissions and usage limits per day, month or lifetime." },
  { icon: Code2, t: "REST API", d: "Send templates and texts, manage contacts and list templates with a simple Bearer API key." },
  { icon: Webhook, t: "Webhooks & Zapier", d: "Push leads in from Zapier, Make, Pabbly, n8n, Google Forms, Typeform or Jotform." },
  { icon: BarChart3, t: "Reports & Analytics", d: "Delivered, read, replied, failed, invalid and duplicate filters on every campaign." },
];

function MoreFeatures() {
  return (
    <HorizontalScroll
      header={
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>And there&apos;s more</Eyebrow>
            <h2 className="s-display text-[36px] text-[#06231a] sm:text-5xl lg:text-[60px]">
              Built in. <span className="s-grad">Not bolted on.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[17px] text-[#4b6358]">
            <span className="lg:hidden">Swipe to see the rest of the toolkit included with AllChat.</span>
            <span className="hidden lg:inline">Keep scrolling to see the rest of the toolkit included with AllChat.</span>
          </p>
        </div>
      }
    >
      {MORE.map((m, i) => (
        <SpotCard key={m.t} tilt className="s-card s-card-hover group flex h-[340px] w-[300px] shrink-0 snap-start flex-col justify-between p-7 sm:w-[340px]">
          <div>
            <div className="text-sm font-bold text-[#25d366]">{String(i + 1).padStart(2, "0")}</div>
            <div className="mt-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ecfdf3] to-[#d6f3df] text-[#075e54] transition-all duration-500 group-hover:rotate-[-6deg] group-hover:scale-110 group-hover:from-[#25d366] group-hover:to-[#128c7e] group-hover:text-white">
              <m.icon className="h-7 w-7" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[#06231a]">{m.t}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#4b6358]">{m.d}</p>
          </div>
        </SpotCard>
      ))}
    </HorizontalScroll>
  );
}

/* ---------------- Numbers ---------------- */
function Numbers() {
  const stats = [
    { n: 12, s: "+", l: "modules in one dashboard" },
    { n: 9, s: "", l: "workflow building blocks" },
    { n: 13, s: "", l: "lead pipeline stages" },
    { n: 2, s: "", l: "AI agent languages" },
  ];
  return (
    <section className="bg-white px-5 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-px overflow-hidden rounded-[28px] border border-black/5 bg-black/5 grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.l} delay={i * 0.08} className="group bg-white p-6 transition-colors sm:p-10 duration-500 hover:bg-[#f3fcf6]">
            <div className="s-display text-4xl text-[#06231a] sm:text-5xl">
              <Counter to={s.n} suffix={s.s} />
            </div>
            <div className="mt-2 text-[13.5px] font-medium text-[#4b6358] sm:mt-3 sm:text-[15px]">{s.l}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Bento ---------------- */
function Bento() {
  return (
    <section className="bg-[#fbfbf8] px-5 py-20 sm:py-28">
      <SectionHead eyebrow="Built for trust" title={<>Secure by design. <span className="s-grad">Simple by default.</span></>} />
      <div className="mx-auto mt-16 grid max-w-7xl gap-5 md:grid-cols-6">
        <Reveal className="md:col-span-4">
          <SpotCard className="s-card s-card-hover h-full p-8 sm:p-10">
            <ShieldCheck className="h-10 w-10 text-[#25d366]" />
            <h3 className="mt-6 text-2xl font-bold text-[#06231a] sm:text-3xl">Connect with Meta Embedded Signup</h3>
            <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-[#4b6358]">
              Link your own WhatsApp Business Account through Meta&apos;s official flow. You never share passwords, and your number, templates and data stay yours.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Official Cloud API", "Your own WABA", "Multiple numbers", "Template sync"].map((t) => (
                <span key={t} className="rounded-full border border-[#d6f3df] bg-[#f3fcf6] px-3 py-1.5 text-[13px] font-medium text-[#075e54]">
                  {t}
                </span>
              ))}
            </div>
          </SpotCard>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-2">
          <SpotCard dark className="s-dark h-full rounded-[28px] p-8 sm:p-10">
            <Lock className="h-10 w-10 text-[#25d366]" />
            <h3 className="mt-6 text-2xl font-bold">Hashed API keys</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-white/60">REST API keys are stored hashed and can be revoked at any time.</p>
            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-mono text-[13px] text-[#25d366]">ac_live_••••••••</div>
          </SpotCard>
        </Reveal>
        <Reveal delay={0.05} className="md:col-span-2">
          <SpotCard className="s-card s-card-hover h-full p-8">
            <KeyRound className="h-9 w-9 text-[#128c7e]" />
            <h3 className="mt-5 text-xl font-bold text-[#06231a]">Role-based team access</h3>
            <p className="mt-2 text-[15px] text-[#4b6358]">Sub-users get only the modules and limits you allow.</p>
          </SpotCard>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-2">
          <SpotCard className="s-card s-card-hover h-full p-8">
            <UserMinus className="h-9 w-9 text-[#128c7e]" />
            <h3 className="mt-5 text-xl font-bold text-[#06231a]">Respect opt-outs</h3>
            <p className="mt-2 text-[15px] text-[#4b6358]">Opted-out numbers are skipped automatically across every send.</p>
          </SpotCard>
        </Reveal>
        <Reveal delay={0.15} className="md:col-span-2">
          <SpotCard className="s-card s-card-hover h-full p-8">
            <Inbox className="h-9 w-9 text-[#128c7e]" />
            <h3 className="mt-5 text-xl font-bold text-[#06231a]">Transparent billing</h3>
            <p className="mt-2 text-[15px] text-[#4b6358]">See balance, recharges and per-message spend in Transactions.</p>
          </SpotCard>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- How it works (line draws on scroll) ---------------- */
function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const steps = [
    ["Sign up", "Create your AllChat account in a minute."],
    ["Connect WhatsApp", "Link your WhatsApp Business Account with Meta Embedded Signup."],
    ["Create templates", "Design messages and submit them to Meta for approval."],
    ["Invite your team", "Add sub-users, set permissions and turn on auto-assignment."],
    ["Launch & automate", "Send campaigns, start drips, switch on workflows and the AI Agent."],
  ];
  return (
    <section className="bg-white px-5 py-20 sm:py-28">
      <SectionHead eyebrow="How it works" title={<>Live in <span className="s-grad">five steps.</span></>} />
      <div ref={ref} className="relative mx-auto mt-16 max-w-3xl">
        <div className="absolute bottom-6 left-[27px] top-6 w-[2px] bg-black/5" />
        <motion.div style={{ scaleY: scrollYProgress }} className="absolute bottom-6 left-[27px] top-6 w-[2px] origin-top bg-gradient-to-b from-[#25d366] to-[#128c7e]" />
        {steps.map(([t, d], i) => (
          <Reveal key={t} delay={0.05} className="group relative mb-6 flex items-start gap-6 last:mb-0">
            <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#d6f3df] bg-white text-lg font-bold text-[#075e54] shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:bg-[#25d366] group-hover:text-white">
              {i + 1}
            </div>
            <div className="flex-1 rounded-2xl border border-black/5 bg-[#fbfdfc] p-5 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#25d366]/30 group-hover:shadow-[0_20px_40px_-25px_rgba(18,140,126,0.6)]">
              <h3 className="text-lg font-bold text-[#06231a]">{t}</h3>
              <p className="mt-1 text-[15px] text-[#4b6358]">{d}</p>
            </div>
          </Reveal>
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
  { q: "What is AllChat?", a: "AllChat is a WhatsApp Business platform developed by The Real Leads. It brings live chat, campaigns, drip sequences, workflows, an AI agent, a WhatsApp shop, appointments and lead management into one dashboard." },
  { q: "How do I connect my WhatsApp number?", a: "Open Settings in the dashboard and connect your own WhatsApp Business Account with Meta Embedded Signup. No passwords are shared with us." },
  { q: "Can my whole team use one number?", a: "Yes. Everyone works from a shared inbox. You can create sub-users with their own permissions, transfer chats and turn on automatic assignment." },
  { q: "Does the AI Agent replace my team?", a: "No. It answers common questions using the business details you give it, and sends your fallback message with your support email when it can't help. Your team can take over any chat." },
  { q: "What does the AI Agent cost?", a: "It uses AI tokens, which you buy from your AllChat balance from ₹500. That is enough for about 2,400 to 6,400 text replies, depending on how much business information the AI reads. You need no AI key of your own." },
  { q: "Can I keep the WhatsApp Business app on my phone?", a: "Yes. You can connect the number you use in the WhatsApp Business app and use it in both places. Messages you type on the phone also appear in AllChat." },
  { q: "Can I connect AllChat to my other tools?", a: "Yes. Use the REST API with an API key, or send leads in from Zapier, Make, Pabbly, n8n, Google Forms, Typeform and Jotform through an inbound webhook URL. Google Sheets and Razorpay connect natively." },
  { q: "Are WhatsApp charges included?", a: "Meta's WhatsApp conversation charges are billed separately from your AllChat plan and deducted from your balance. Every charge appears in Transactions." },
];

export default function AllChatPage() {
  return (
    <div className="overflow-x-clip text-[#06231a]">
      <Hero />
      <Ticker />
      <Statement />
      {/* A box of its own: the scroll scene below measures itself at once, and would make phones lay out this long part too */}
      <div className="s-later" style={{ containIntrinsicSize: "auto 7100px" }}><ProductStory /></div>
      <div className="s-later" style={{ containIntrinsicSize: "auto 6300px" }}>
        <MoreFeatures />
        <Numbers />
        <Bento />
        <HowItWorks />
        <Industries />
        <section className="bg-white px-5 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.4fr]">
            <SectionHead align="left" eyebrow="FAQ" title={<>Questions, <span className="s-grad">answered.</span></>} sub={<>Still curious? Read the <Link href="/docs" className="font-semibold text-[#128c7e] underline-offset-4 hover:underline">documentation</Link> or <Link href="/contact" className="font-semibold text-[#128c7e] underline-offset-4 hover:underline">talk to us</Link>.</>} />
            <Reveal delay={0.1}>
              <FAQList items={FAQS} />
            </Reveal>
          </div>
        </section>
        <CTABand title={["Ready to grow on", <span key="w" className="s-grad-light">WhatsApp?</span>]} sub="Set up in minutes. Our team helps you onboard on every plan." />
      </div>
    </div>
  );
}
