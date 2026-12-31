"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CalendarCheck,
  ClipboardList,
  Code2,
  Droplets,
  FileSpreadsheet,
  FlaskConical,
  GitBranch,
  Inbox,
  Kanban,
  LayoutTemplate,
  Megaphone,
  MessageCircle,
  Search,
  ShoppingBag,
  Tags,
  UserMinus,
  Users,
  Webhook,
} from "lucide-react";
import { EASE, Eyebrow, Fit, Marquee, Parallax, Reveal, SectionHead, SpotCard, Stagger } from "@/components/site/motion";
import { CTABand, PageHero } from "@/components/site/ui";
import {
  AIAgentMock,
  ApiMock,
  AppointmentMock,
  CampaignMock,
  DripMock,
  InboxMock,
  PipelineMock,
  ShopMock,
  WorkflowMock,
} from "@/components/site/mockups";

type Block = {
  id: string;
  nav: string;
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  Visual: ComponentType;
  doc: string;
};

const BLOCKS: Block[] = [
  {
    id: "messaging",
    nav: "Live Chat",
    eyebrow: "Messaging",
    title: "Every customer conversation in one shared inbox.",
    body: "Your team answers WhatsApp from one place instead of one phone. Search chats, send text, images, video, documents and approved templates, and keep the full history of every customer.",
    bullets: ["Shared team inbox", "Assign & transfer chats", "Automatic round-robin assignment", "Internal notes", "Send templates inside chat", "Contact activity history"],
    Visual: InboxMock,
    doc: "/docs#live-chat",
  },
  {
    id: "campaigns",
    nav: "Campaigns",
    eyebrow: "Campaigns",
    title: "Broadcast approved templates to thousands.",
    body: "Choose a template, load your audience from a tag, an Excel/CSV file or a pasted list, and send now or on a schedule. Pause, resume or stop any time and drill into every message.",
    bullets: ["Tag, Excel/CSV or manual audiences", "Schedule, pause & resume", "Media headers & variables", "Replied / read / failed filters", "Google Sheet campaigns", "Message-level reports"],
    Visual: CampaignMock,
    doc: "/docs#create-campaign",
  },
  {
    id: "drip",
    nav: "Drip",
    eyebrow: "Drip Campaigns",
    title: "Automated sequences that nurture every lead.",
    body: "Line up template or text steps with delays in minutes, hours or days and a fixed send time. Enrol contacts by tag or from a spreadsheet and watch sent, failed and skipped counts per step.",
    bullets: ["Multi-step sequences", "Delay + send-time per step", "Enrol by tag or sheet upload", "Pause, stop or resume", "Button-reply report filters", "Export results"],
    Visual: DripMock,
    doc: "/docs#drip-campaigns",
  },
  {
    id: "workflows",
    nav: "Workflows",
    eyebrow: "Workflow Builder",
    title: "Build chatbots by dragging blocks.",
    body: "Start a flow when a customer sends a keyword, then chain messages, buttons, lists, delays and actions on a visual canvas. Choose a simple menu bot or smart chat, and share flows as JSON.",
    bullets: ["Exact or contains keywords", "Message, URL & call buttons", "Delay & inactivity timers", "Tag, opt-out & form actions", "Book-appointment block", "Import / export JSON"],
    Visual: WorkflowMock,
    doc: "/docs#workflows",
  },
  {
    id: "ai",
    nav: "AI Agent",
    eyebrow: "AI Agent",
    title: "An AI assistant trained on your business.",
    body: "Give the agent your business details, a PDF or your website. It replies on WhatsApp, Instagram and Facebook in English, Hindi or Hinglish, day and night, and can listen to voice notes.",
    bullets: ["Learns from a PDF or your website", "WhatsApp, Instagram, Facebook", "English, Hindi and Hinglish", "Listens to voice notes", "Fallback with support email", "No AI key of your own needed"],
    Visual: AIAgentMock,
    doc: "/docs#ai-agent",
  },
  {
    id: "commerce",
    nav: "Shop",
    eyebrow: "E-commerce",
    title: "Sell and get paid without leaving WhatsApp.",
    body: "Create products, categories and catalogues, sync them to your Meta catalogue and send product messages. Orders arrive in AllChat, collect the address, take payment and update status.",
    bullets: ["Products, categories, catalogues", "Meta Commerce catalogue sync", "Razorpay payment links", "Cash on delivery", "New → Confirmed → Shipped → Delivered", "Order notification templates"],
    Visual: ShopMock,
    doc: "/docs#ecommerce",
  },
  {
    id: "appointments",
    nav: "Appointments",
    eyebrow: "Appointments",
    title: "Let customers book slots in chat.",
    body: "Set your slots and busy days, and customers book from a workflow. Reminders go out before the visit, feedback after, and birthday wishes on the day.",
    bullets: ["Date & slot picker", "Busy days & blocked hours", "Reminders before / after", "Booked, completed, no-show", "Birthday messages", "Appointment reports"],
    Visual: AppointmentMock,
    doc: "/docs#appointments",
  },
  {
    id: "leads",
    nav: "Leads",
    eyebrow: "Lead Management",
    title: "A pipeline that moves at chat speed.",
    body: "Track every lead through stages from New and Hot to Meeting, Won or Nurture. Log follow-up activities, set reminders, see them on the calendar and export lead-type reports.",
    bullets: ["13 pipeline stages", "Follow-up activities", "Reminder center", "Calendar view", "Transfer leads", "Lead-type report export"],
    Visual: PipelineMock,
    doc: "/docs#lead-pipeline",
  },
];

const GRID = [
  { icon: MessageCircle, t: "Live Chat", d: "Real-time WhatsApp conversations with media and templates." },
  { icon: Inbox, t: "Team Inbox", d: "Shared inbox with assignment, transfer and notes." },
  { icon: LayoutTemplate, t: "Template Builder", d: "Headers, variables, buttons and live preview, submitted to Meta." },
  { icon: FlaskConical, t: "Test Messages", d: "Send a template to one number and check the report." },
  { icon: Megaphone, t: "Bulk Campaigns", d: "Tag, Excel/CSV or manual audiences with scheduling." },
  { icon: Droplets, t: "Drip Campaigns", d: "Timed multi-step sequences with per-step stats." },
  { icon: GitBranch, t: "Workflows", d: "Visual chatbot builder with nine block types." },
  { icon: Bot, t: "AI Agent", d: "Answers from your details, PDFs and website." },
  { icon: ShoppingBag, t: "WhatsApp Shop", d: "Catalogues, orders, Razorpay and COD." },
  { icon: CalendarCheck, t: "Appointments", d: "Slots, reminders, busy days and birthdays." },
  { icon: Kanban, t: "Lead Pipeline", d: "Stages, follow-ups, calendar and reports." },
  { icon: ClipboardList, t: "Forms", d: "Conversational forms with completion messages." },
  { icon: Tags, t: "Tags", d: "Segment contacts manually or from workflows." },
  { icon: UserMinus, t: "Opt-outs", d: "Opted-out numbers are skipped automatically." },
  { icon: FileSpreadsheet, t: "Google Sheets", d: "Sheet-driven campaigns and auto-synced reports." },
  { icon: Users, t: "Sub-users & Roles", d: "Per-user permissions and usage limits." },
  { icon: BarChart3, t: "Reports", d: "Delivery, read, reply and failure analytics." },
  { icon: Search, t: "Command Palette", d: "Jump anywhere in the dashboard with ⌘K / Ctrl K." },
  { icon: Code2, t: "REST API", d: "Messages, contacts and templates over HTTPS." },
  { icon: Webhook, t: "Inbound Webhooks", d: "Leads from Zapier, Make, Pabbly, n8n and forms." },
];

const INTEGRATIONS = [
  ["WhatsApp Cloud API", "#25D366"],
  ["Meta Commerce", "#0866FF"],
  ["Razorpay", "#0C2451"],
  ["Google Sheets", "#0F9D58"],
  ["Excel / CSV", "#107C41"],
  ["Google Forms", "#7248B9"],
  ["Typeform", "#262627"],
  ["Jotform", "#FF6100"],
  ["Zapier", "#FF4F00"],
  ["Make", "#6D00CC"],
  ["Pabbly Connect", "#2E7BF6"],
  ["n8n", "#EA4B71"],
  ["Webhooks", "#334155"],
  ["REST API", "#0F172A"],
];

function SubNav() {
  const [active, setActive] = useState(BLOCKS[0].id);
  const barRef = useRef<HTMLDivElement>(null);

  // Keep the active tab visible inside the bar on small screens (scrolls the bar only, not the page).
  useEffect(() => {
    const bar = barRef.current;
    const pill = bar?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    if (!bar || !pill) return;
    const target = pill.offsetLeft - bar.clientWidth / 2 + pill.offsetWidth / 2;
    bar.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [active]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    BLOCKS.forEach((b) => {
      const el = document.getElementById(b.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <div className="sticky top-[76px] z-30 flex justify-center px-3 sm:top-[84px]">
      <div ref={barRef} className="s-noscrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-white bg-white/80 p-1.5 shadow-[0_10px_30px_-15px_rgba(7,94,84,0.35)] backdrop-blur-xl">
        {BLOCKS.map((b) => (
          <a key={b.id} data-tab={b.id} href={`#${b.id}`} className="relative shrink-0 rounded-full px-3.5 py-2 text-[13px] font-semibold sm:px-4">
            {active === b.id && (
              <motion.span layoutId="feat-pill" className="absolute inset-0 rounded-full bg-[#06231a]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
            )}
            <span className={`relative transition-colors ${active === b.id ? "text-white" : "text-[#4b6358] hover:text-[#06231a]"}`}>{b.nav}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

function FeatureBlock({ b, i }: { b: Block; i: number }) {
  const flip = i % 2 === 1;
  return (
    <section id={b.id} className="scroll-mt-40 px-5 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>
          <Reveal>
            <div className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#128c7e]">
              {String(i + 1).padStart(2, "0")} · {b.eyebrow}
            </div>
            <h2 className="s-display text-3xl text-[#06231a] sm:text-4xl">{b.title}</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-[#4b6358]">{b.body}</p>
          </Reveal>
          <Stagger className="mt-8 grid gap-3 sm:grid-cols-2" gap={0.05}>
            {b.bullets.map((x) => (
              <div key={x} className="group flex h-full items-center gap-3 rounded-2xl border border-black/5 bg-white px-4 py-3 text-[14.5px] font-medium text-[#0b3b31] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25d366]/40 hover:shadow-[0_12px_24px_-16px_rgba(18,140,126,0.6)]">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#25d366]/15 text-xs text-[#128c7e] transition-colors group-hover:bg-[#25d366] group-hover:text-white">✓</span>
                {x}
              </div>
            ))}
          </Stagger>
          <Reveal delay={0.1}>
            <Link href={b.doc} className="group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-[#128c7e]">
              <span className="s-link">Read the guide</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <div className={`relative flex min-w-0 justify-center ${flip ? "lg:order-1" : ""}`}>
          <div aria-hidden className="absolute inset-10 rounded-full bg-[#25d366]/20 blur-[90px]" />
          <Parallax speed={0.35} className="relative w-full">
            <motion.div initial={{ opacity: 0, scale: 0.92, rotate: flip ? -3 : 3 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 1.1, ease: EASE }}>
              <Fit>
                <b.Visual />
              </Fit>
            </motion.div>
          </Parallax>
        </div>
      </div>
    </section>
  );
}

export default function FeaturesPage() {
  return (
    <div className="overflow-x-clip bg-[#fbfbf8] text-[#06231a]">
      <PageHero
        eyebrow="Platform features"
        lines={["Everything your team", <span key="g" className="s-grad">needs on WhatsApp.</span>]}
        sub="Messaging, campaigns, drips, chatbots, an AI agent, commerce, appointments and leads, built into one dashboard on the official WhatsApp Business Platform."
      >
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {BLOCKS.map((b) => (
            <a key={b.id} href={`#${b.id}`} className="rounded-full border border-black/5 bg-white/80 px-4 py-2 text-[13px] font-semibold text-[#075e54] transition hover:-translate-y-0.5 hover:border-[#25d366]">
              {b.nav}
            </a>
          ))}
        </div>
      </PageHero>

      <SubNav />
      {BLOCKS.map((b, i) => (
        <FeatureBlock key={b.id} b={b} i={i} />
      ))}

      {/* All features grid */}
      <section className="bg-white px-5 py-20 sm:py-28">
        <SectionHead eyebrow="At a glance" title={<>Twenty tools. <span className="s-grad">One login.</span></>} sub="Hover any card to see it light up." />
        <Stagger className="mx-auto mt-16 grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4" gap={0.03}>
          {GRID.map((g) => (
            <SpotCard key={g.t} className="s-card s-card-hover group h-full p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ecfdf3] text-[#075e54] transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-[#25d366] group-hover:text-white">
                <g.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#06231a]">{g.t}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#4b6358]">{g.d}</p>
            </SpotCard>
          ))}
        </Stagger>
      </section>

      {/* Integrations & API */}
      <section className="s-dark relative overflow-hidden px-5 py-20 sm:py-28">
        <div className="s-grid-dark s-mask-fade pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <Reveal className="min-w-0">
            <Eyebrow dark>Integrations & API</Eyebrow>
            <h2 className="s-display text-3xl text-white sm:text-4xl lg:text-[44px]">
              Plug AllChat into <span className="s-grad-light">everything.</span>
            </h2>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-white/60">
              Create an API key and send WhatsApp messages from your own software, or paste an inbound URL into Zapier, Make, Pabbly, n8n or your form tool to turn submissions into contacts and messages.
            </p>
            <div className="mt-8 grid max-w-lg grid-cols-2 gap-3 text-[14px]">
              {["POST /v1/messages", "GET · POST /v1/contacts", "GET /v1/templates", "GET /v1/me"].map((e) => (
                <div key={e} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 font-mono text-[#a7f3d0] transition hover:border-[#25d366]/50 hover:bg-[#25d366]/10">
                  {e}
                </div>
              ))}
            </div>
            <Link href="/docs#rest-api" className="s-btn s-btn-white group mt-8">
              API documentation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <Reveal delay={0.15} className="min-w-0">
            <Fit>
              <ApiMock />
            </Fit>
          </Reveal>
        </div>
        <div className="relative mt-20 space-y-4">
          <Marquee duration={40}>
            {INTEGRATIONS.map(([n, c]) => (
              <IntegrationChip key={n} n={n} c={c} />
            ))}
          </Marquee>
        </div>
      </section>

      <CTABand title={["See it on", <span key="g" className="s-grad-light">your own number.</span>]} sub="Book a walkthrough and we'll set up your first campaign and workflow with you." />
    </div>
  );
}

function IntegrationChip({ n, c }: { n: string; c: string }) {
  return (
    <span className="group flex items-center gap-3 whitespace-nowrap rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 text-[15px] font-semibold text-white/85 transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/10">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg text-[11px] font-bold text-white transition-transform duration-300 group-hover:scale-110" style={{ background: c }}>
        {n.slice(0, 2).toUpperCase()}
      </span>
      {n}
    </span>
  );
}
