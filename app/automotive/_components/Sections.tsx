'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import {
  ArrowRight,
  ArrowRightLeft,
  BarChart3,
  Bell,
  Bot,
  CalendarCheck,
  CalendarClock,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Contact,
  FileSpreadsheet,
  FileText,
  Headset,
  Megaphone,
  MessageSquarePlus,
  Send,
  Plus,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Users,
  Webhook,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  faqItems,
  highlights,
  plans,
  steps,
  testimonials,
  WHATSAPP_NUMBER_URL,
  type Highlight,
} from './data';
import { Counter, EASE, Eyebrow, H2, Reveal, WhatsAppIcon, useDirectProgress, useLite } from './primitives';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/* ═══════════════ Highlights — horizontal scroll rail ═══════════════ */
export function Highlights() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);

  useIsoLayoutEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const springy = useSpring(scrollYProgress, { stiffness: 160, damping: 32, restDelta: 0.0005 });
  const lite = useLite();
  const direct = useDirectProgress(scrollYProgress);
  const smooth = lite ? direct : springy;
  const x = useTransform(smooth, [0.05, 0.95], [0, -distance]);
  const bar = useTransform(smooth, [0.05, 0.95], [0, 1]);

  if (reduce) {
    return (
      <section id="features" className="bg-[#e7fbee] px-5 py-24">
        <HighlightsHeading />
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((h) => (
            <HighlightCard key={h.title} h={h} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} id="features" className="relative bg-[#e7fbee]" style={{ height: '340vh' }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-14">
        <div className="auto-dots pointer-events-none absolute inset-0 opacity-60" />
        <HighlightsHeading />
        <motion.div ref={trackRef} style={{ x }} className="relative mt-10 flex w-max gap-5 px-5 sm:gap-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {highlights.map((h) => (
            <HighlightCard key={h.title} h={h} />
          ))}
        </motion.div>
        <div className="relative mx-auto mt-10 h-[3px] w-40 overflow-hidden rounded-full bg-[#075e54]/15">
          <motion.div style={{ scaleX: bar }} className="h-full origin-left rounded-full bg-[#128c7e]" />
        </div>
      </div>
    </section>
  );
}

function HighlightsHeading() {
  return (
    <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
      <Eyebrow>Features</Eyebrow>
      <h2 className={H2}>
        Everything you need to <span className="auto-gradient-text">scale WhatsApp.</span>
      </h2>
    </div>
  );
}

function HighlightCard({ h }: { h: Highlight }) {
  const tones = {
    dark: 'auto-deep',
    light: 'bg-white text-[#06231a] border border-[#d6f3df]',
    green: 'bg-gradient-to-br from-[#25d366] to-[#128c7e] text-white',
  } as const;
  const muted = h.tone === 'light' ? 'text-[#4b6358]' : 'text-white/80';
  const Icon = h.icon;
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: EASE }}
      className={`relative flex h-[440px] w-[78vw] max-w-[360px] shrink-0 flex-col overflow-hidden rounded-[28px] p-7 shadow-[0_30px_60px_-30px_rgba(7,94,84,0.45)] sm:h-[480px] sm:w-[360px] ${tones[h.tone]}`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            h.tone === 'light' ? 'bg-emerald-50 text-[#128c7e]' : 'bg-white/15 text-white'
          }`}
        >
          {h.tag}
        </span>
        <Icon className="h-5 w-5 opacity-60" />
      </div>
      <h3 className="auto-display mt-4 text-[26px] leading-tight">{h.title}</h3>
      <p className={`mt-2 text-[15px] leading-relaxed ${muted}`}>{h.desc}</p>
      <div className="relative mt-auto flex h-[190px] items-end justify-center">
        <HighlightVisual tag={h.tag} />
      </div>
    </motion.article>
  );
}

function HighlightVisual({ tag }: { tag: string }) {
  switch (tag) {
    case 'Campaigns':
      return (
        <div className="relative h-full w-full">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1 - i * 0.25, y: 0, rotate: (i - 1) * 6 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}
              className="absolute left-1/2 w-[220px] -translate-x-1/2 rounded-2xl bg-[#dcf8c6] p-3 text-[12px] text-[#111b21] shadow-xl"
              style={{ zIndex: 3 - i, marginLeft: (i - 1) * 18, bottom: 8 + i * 22 }}
            >
              🚗 New SUV launch! Special benefits this month.
              <div className="mt-2 grid grid-cols-2 gap-1.5 text-center text-[10px] font-semibold text-[#128c7e]">
                <span className="rounded-md bg-white py-1">View offer</span>
                <span className="rounded-md bg-white py-1">Talk to sales</span>
              </div>
            </motion.div>
          ))}
        </div>
      );
    case 'AI':
      return (
        <div className="relative flex h-full w-full items-center justify-center">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute rounded-full border border-white/40"
              style={{ width: 70 + i * 50, height: 70 + i * 50 }}
              animate={{ scale: [1, 1.08, 1], opacity: [0.7, 0.25, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }}
            />
          ))}
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#075e54] shadow-[0_0_60px_rgba(255,255,255,0.6)]">
            <Bot className="h-9 w-9" />
          </div>
          <span className="absolute bottom-3 rounded-full bg-black/15 px-3 py-1 text-[11px] font-semibold">Replies 24×7</span>
        </div>
      );
    case 'Team':
      return (
        <div className="flex w-full flex-col gap-2 pb-2">
          {[
            ['R', 'Rahul', 'Sales', '#25d366'],
            ['A', 'Anita', 'Service', '#128c7e'],
            ['V', 'Vikram', 'Finance', '#075e54'],
          ].map(([init, name, team, color], i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.12 }}
              className="flex items-center gap-3 rounded-2xl bg-[#f0fdf6] px-3 py-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white" style={{ background: color }}>
                {init}
              </span>
              <span className="text-[13px] font-semibold">{name}</span>
              <span className="ml-auto text-[11px] text-[#4b6358]">{team}</span>
            </motion.div>
          ))}
        </div>
      );
    case 'Automation':
      return (
        <div className="flex w-full items-center justify-between pb-6">
          {[MessageSquarePlus, Bot, Tag].map((I, i) => (
            <div key={i} className="flex flex-1 items-center">
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE, delay: i * 0.3 }}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25"
              >
                <I className="h-6 w-6 text-[#b9f6ca]" />
              </motion.div>
              {i < 2 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: EASE, delay: i * 0.3 + 0.25 }}
                  className="mx-1 h-[2px] flex-1 origin-left bg-gradient-to-r from-[#25d366] to-[#25d366]/30"
                />
              )}
            </div>
          ))}
        </div>
      );
    case 'Templates':
      return (
        <div className="w-full pb-2">
          <div className="rounded-2xl bg-[#f0fdf6] p-3">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold">service_reminder_v2</span>
              <span className="rounded-full bg-[#25d366]/15 px-2 py-0.5 font-semibold text-[#128c7e]">Approved</span>
            </div>
            <div className="mt-2 rounded-xl bg-white p-2.5 text-[12px] leading-snug text-[#4b6358]">
              Hi {'{{1}}'}, your {'{{2}}'} is due for service on {'{{3}}'}. Reply YES to confirm.
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5 text-center text-[10.5px] font-semibold text-[#128c7e]">
              <span className="rounded-lg bg-white py-1.5">Yes</span>
              <span className="rounded-lg bg-white py-1.5">Call me</span>
            </div>
          </div>
        </div>
      );
    default:
      return (
        <div className="flex h-[150px] w-full items-end gap-2 pb-2">
          {[40, 62, 48, 80, 66, 92, 74].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE, delay: i * 0.07 }}
              className="flex-1 rounded-t-md bg-gradient-to-t from-white/30 to-white/95"
            />
          ))}
        </div>
      );
  }
}

/* ═══════════════ Dealer bento ═══════════════ */
export function DealerBento({ onBookDemo }: { onBookDemo: () => void }) {
  return (
    <section id="auto-dealers" className="bg-[#e7fbee] px-5 py-28 md:py-36">
      <div className="mx-auto max-w-7xl lg:px-3">
        <Reveal className="max-w-3xl">
          <Eyebrow>Industry focus</Eyebrow>
          <h2 className={H2}>
            Built for <span className="auto-gradient-text">automobile dealerships.</span>
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-[#4b6358] sm:text-xl">
            Launch new models, answer every inquiry and keep your service centre busy. AllChat helps auto dealers engage
            buyers at every step of the journey.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {/* Launches */}
          <Reveal className="lg:col-span-2">
            <div className="auto-deep h-full overflow-hidden rounded-[28px] p-7 sm:p-9">
              <TileHead icon={Rocket} title="New launches & inquiries" desc="Broadcast new model reveals instantly and handle thousands of inbound inquiries with AI." dark />
              <div className="mt-8 grid gap-8 sm:grid-cols-[auto_1fr] sm:items-end">
                <div>
                  <div className="auto-display auto-gradient-text-light text-6xl sm:text-7xl">
                    <Counter to={5000} />
                  </div>
                  <div className="text-sm text-emerald-100/70">contacts reached in one campaign</div>
                </div>
                <div className="space-y-4">
                  {[
                    { label: 'Delivered', value: '4,950', pct: 99 },
                    { label: 'Read', value: '4,200', pct: 84 },
                    { label: 'Replies', value: '1,120', pct: 22 },
                  ].map((r, i) => (
                    <div key={r.label}>
                      <div className="mb-1.5 flex justify-between text-[13px]">
                        <span className="text-emerald-100/75">{r.label}</span>
                        <span className="font-semibold">{r.value}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/15">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${r.pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.6, ease: EASE, delay: 0.2 + i * 0.15 }}
                          className="h-full rounded-full bg-gradient-to-r from-[#25d366] to-[#b9f6ca]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Brochures */}
          <Reveal delay={0.08}>
            <Tile>
              <TileHead icon={FileText} title="Brochures & price lists" desc="Send variant brochures, price lists and offers as PDFs, images or videos in one tap." />
              <div className="relative mt-7 h-[150px]">
                {['Elevate_Brochure.pdf', 'Price_List_Oct.pdf', 'Festive_Offers.pdf'].map((f, i) => (
                  <motion.div
                    key={f}
                    initial={{ opacity: 0, y: 30, rotate: 0 }}
                    whileInView={{ opacity: 1, y: 0, rotate: (i - 1) * 4 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.15 }}
                    className="absolute inset-x-4 flex items-center gap-3 rounded-xl border border-emerald-100 bg-[#f8fefb] p-3 shadow-sm"
                    style={{ top: i * 44, zIndex: 3 - i }}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ff3b30]/10">
                      <FileText className="h-4 w-4 text-[#ff3b30]" />
                    </span>
                    <span className="text-[12.5px] font-semibold">{f}</span>
                    <Check className="ml-auto h-4 w-4 text-[#25d366]" />
                  </motion.div>
                ))}
              </div>
            </Tile>
          </Reveal>

          {/* Service reminders */}
          <Reveal>
            <Tile>
              <TileHead icon={Wrench} title="Service reminders" desc="Automated service-due reminders reduce no-shows at your service centre." />
              <div className="relative mt-7 h-[150px]">
                {[
                  { t: 'Service due in 3 days', s: 'Nexon · KA 05 MX 2231' },
                  { t: 'Customer replied: “Yes” ✓', s: 'Service advisor notified' },
                ].map((n, i) => (
                  <motion.div
                    key={n.t}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.2 + i * 0.35 }}
                    className="absolute inset-x-0 flex items-center gap-3 rounded-2xl bg-[#f0fdf6] p-3"
                    style={{ top: i * 74 }}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#25d366]">
                      <Bell className="h-4 w-4 text-white" />
                    </span>
                    <span>
                      <span className="block text-[13px] font-semibold">{n.t}</span>
                      <span className="block text-[11.5px] text-[#4b6358]">{n.s}</span>
                    </span>
                  </motion.div>
                ))}
              </div>
            </Tile>
          </Reveal>

          {/* Follow-ups */}
          <Reveal delay={0.08} className="lg:col-span-2">
            <Tile>
              <TileHead icon={Zap} title="Walk-in follow-ups on autopilot" desc="Showroom visitors get an automatic follow-up after 3 days, so warm leads never go cold." />
              <FollowUpLine />
            </Tile>
          </Reveal>

          {/* CRM */}
          <Reveal className="lg:col-span-3">
            <Tile>
              <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-center">
                <TileHead icon={Users} title="CRM & lead routing" desc="Plug AllChat into the tools you already run, and route every WhatsApp lead to the right branch." />
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {[
                    { icon: FileSpreadsheet, t: 'Google Sheets', d: 'Auto-log messages and leads instantly.' },
                    { icon: Webhook, t: 'Custom Webhooks', d: 'Trigger workflows on your own server.' },
                    { icon: Code2, t: 'REST APIs', d: 'Integrate with your existing stack.' },
                    { icon: Users, t: 'Lead Routing', d: 'Assign leads to sales reps instantly.' },
                  ].map(({ icon: I, t, d }, i) => (
                    <motion.div
                      key={t}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
                      className="rounded-2xl bg-[#f0fdf6] p-4"
                    >
                      <I className="h-5 w-5 text-[#128c7e]" />
                      <div className="mt-3 text-[14px] font-semibold">{t}</div>
                      <div className="mt-1 text-[12.5px] leading-snug text-[#4b6358]">{d}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Tile>
          </Reveal>
        </div>

        <Reveal className="mt-12 text-center">
          <button onClick={onBookDemo} className="auto-btn-primary inline-flex items-center gap-2">
            Get Auto Dealers Demo <ArrowRight className="h-4 w-4" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

function Tile({ children }: { children: React.ReactNode }) {
  return <div className="auto-card h-full overflow-hidden p-7 sm:p-9">{children}</div>;
}

function TileHead({
  icon: Icon,
  title,
  desc,
  dark = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  dark?: boolean;
}) {
  return (
    <div>
      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${dark ? 'bg-white/15' : 'border border-emerald-200 bg-gradient-to-br from-emerald-100 to-emerald-50'}`}>
        <Icon className={`h-5 w-5 ${dark ? 'text-[#b9f6ca]' : 'text-[#128c7e]'}`} />
      </div>
      <h3 className="auto-display mt-4 text-2xl tracking-[-0.02em]">{title}</h3>
      <p className={`mt-2 max-w-md text-[15px] leading-relaxed ${dark ? 'text-emerald-100/75' : 'text-[#4b6358]'}`}>{desc}</p>
    </div>
  );
}

function FollowUpLine() {
  const nodes = [
    { label: 'Day 0', t: 'Showroom visit', s: 'Contact saved' },
    { label: 'Day 3', t: 'Auto follow-up', s: '“How was your visit?”' },
    { label: 'Reply', t: 'Lead re-engaged', s: 'Assigned to sales' },
  ];
  return (
    <div className="relative mt-10">
      <div className="absolute left-[16%] right-[16%] top-7 h-[2px] overflow-hidden bg-emerald-100">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
          className="h-full origin-left bg-gradient-to-r from-[#25d366] to-[#128c7e]"
        />
      </div>
      <div className="relative grid grid-cols-3">
        {nodes.map((n, i) => (
          <motion.div
            key={n.t}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.3 + i * 0.45 }}
            className="flex flex-col items-center text-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#25d366] to-[#075e54] text-[11px] font-bold text-white ring-4 ring-white">
              {n.label}
            </div>
            <div className="mt-3 text-[14px] font-semibold">{n.t}</div>
            <div className="text-[12px] text-[#4b6358]">{n.s}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════ How it works ═══════════════ */
export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <section id="how" className="bg-white px-5 py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[5fr_7fr] lg:px-3">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Eyebrow>Process</Eyebrow>
            <h2 className={H2}>
              How <span className="auto-gradient-text">AllChat</span> works.
            </h2>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-[#4b6358] sm:text-xl">
              No new phones, no new apps for your team. Connect once and start selling.
            </p>
          </Reveal>
        </div>
        <div ref={ref} className="relative pl-14 sm:pl-20">
          <div className="absolute bottom-2 left-[23px] top-2 w-[2px] rounded-full bg-emerald-100 sm:left-[27px]">
            <motion.div style={{ scaleY: line }} className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#25d366] to-[#128c7e]" />
          </div>
          <div className="space-y-16 sm:space-y-24">
            {steps.map(({ num, title, desc, icon: Icon, tags }, i) => (
              <Reveal key={num} delay={i * 0.05}>
                <div className="relative">
                  <div className="absolute -left-14 top-0 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#25d366] to-[#075e54] text-white shadow-lg shadow-emerald-500/30 ring-8 ring-white sm:-left-20 sm:h-14 sm:w-14">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#128c7e]">Step {num}</div>
                  <h3 className="auto-display mt-2 text-4xl sm:text-5xl">{title}</h3>
                  <p className="mt-3 max-w-lg text-[17px] leading-relaxed text-[#4b6358]">{desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <span key={t} className="rounded-full bg-emerald-50 px-3 py-1 text-[12.5px] font-semibold text-[#128c7e]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ Testimonials ═══════════════ */
const SLIDE_MS = 6000;
export function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % testimonials.length), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [active, paused]);
  const go = (d: number) => setActive((a) => (a + d + testimonials.length) % testimonials.length);
  const t = testimonials[active];

  return (
    <section
      id="testimonials"
      className="auto-mesh relative overflow-hidden px-5 py-28 md:py-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative mx-auto max-w-5xl">
        <Reveal className="text-center">
          <Eyebrow>Testimonials</Eyebrow>
          <h2 className={H2}>
            Loved by <span className="auto-gradient-text">Indian businesses.</span>
          </h2>
        </Reveal>

        <div className="auto-card relative mt-14 min-h-[340px] px-6 py-10 sm:min-h-[300px] sm:px-14 sm:py-14">
          <span className="auto-display pointer-events-none absolute left-6 top-2 text-[120px] leading-none text-emerald-100">“</span>
          <AnimatePresence mode="wait">
            <motion.figure
              key={active}
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
              transition={{ duration: 0.55, ease: EASE }}
              className="relative text-center"
            >
              <div className="mb-5 flex justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-[#ffb400] text-[#ffb400]" />
                ))}
              </div>
              <blockquote className="mx-auto max-w-3xl text-[19px] font-medium leading-[1.5] text-[#06231a] sm:text-[24px]">{t.message}</blockquote>
              <figcaption className="mt-8 flex items-center justify-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#25d366] to-[#075e54] font-bold text-white">
                  {t.name[0]}
                </span>
                <span className="text-left">
                  <span className="block font-bold">{t.name}</span>
                  <span className="block text-sm text-[#4b6358]">{t.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button aria-label="Previous testimonial" onClick={() => go(-1)} className="auto-round-btn">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((x, i) => (
              <button
                key={x.name}
                aria-label={`Show testimonial from ${x.name}`}
                onClick={() => setActive(i)}
                className="relative h-2.5 overflow-hidden rounded-full bg-[#075e54]/15 transition-all duration-500"
                style={{ width: i === active ? 44 : 10 }}
              >
                {i === active && (
                  <motion.span
                    key={`${active}-${paused}`}
                    className="absolute inset-y-0 left-0 rounded-full bg-[#128c7e]"
                    initial={{ width: '0%' }}
                    animate={{ width: paused ? '0%' : '100%' }}
                    transition={{ duration: paused ? 0 : SLIDE_MS / 1000, ease: 'linear' }}
                  />
                )}
              </button>
            ))}
          </div>
          <button aria-label="Next testimonial" onClick={() => go(1)} className="auto-round-btn">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ Pricing ═══════════════ */
export function Pricing({ onBookDemo }: { onBookDemo: () => void }) {
  return (
    <section id="pricing" className="relative bg-[#e7fbee] px-5 py-28 md:py-36">
      <div className="auto-dots pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl lg:px-3">
        <Reveal className="text-center">
          <Eyebrow>Pricing</Eyebrow>
          <h2 className={H2}>
            Simple <span className="auto-gradient-text">plans.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[17px] text-[#4b6358] sm:text-xl">
            Yearly pricing. Meta WhatsApp messaging charges apply separately.
          </p>
        </Reveal>

        <div className="mt-16 grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((plan, i) => {
            const dark = plan.featured;
            return (
              <Reveal key={plan.name} delay={i * 0.08} className="h-full">
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className={`flex h-full flex-col rounded-[28px] p-8 sm:p-10 ${dark ? 'auto-deep shadow-[0_40px_80px_-30px_rgba(7,94,84,0.7)]' : 'auto-card'}`}
                >
                  <div className="auto-display text-2xl">{plan.name}</div>
                  <p className={`mt-1 text-[14px] ${dark ? 'text-emerald-100/75' : 'text-[#4b6358]'}`}>{plan.tagline}</p>
                  <div className="mt-8 flex items-baseline gap-1">
                    <span className={`auto-display text-5xl ${dark ? '' : 'text-[#075e54]'}`}>{plan.price}</span>
                    <span className={dark ? 'text-emerald-100/75' : 'text-[#4b6358]'}>{plan.period}</span>
                  </div>
                  <div className={`mt-2 h-5 text-[13px] ${dark ? 'text-emerald-100/65' : 'text-[#4b6358]'}`}>{plan.alt}</div>

                  <button
                    onClick={onBookDemo}
                    className={`mt-8 w-full rounded-full py-3 text-[15px] font-semibold transition ${
                      dark ? 'bg-white text-[#075e54] hover:bg-emerald-50' : 'bg-gradient-to-r from-[#25d366] to-[#128c7e] text-white hover:opacity-90'
                    }`}
                  >
                    Get started
                  </button>

                  <div className={`my-8 h-px ${dark ? 'bg-white/15' : 'bg-emerald-100'}`} />

                  {plan.intro && <div className={`mb-4 text-[14px] font-semibold ${dark ? '' : 'text-[#075e54]'}`}>{plan.intro}</div>}
                  <ul className="flex-1 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[14.5px]">
                        <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${dark ? 'bg-white/15' : 'bg-emerald-50'}`}>
                          <Check className={`h-3 w-3 ${dark ? 'text-[#b9f6ca]' : 'text-[#128c7e]'}`} />
                        </span>
                        <span className={dark ? 'text-emerald-50/90' : 'text-[#4b6358]'}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 space-y-2">
                    {plan.notes.map((n) => (
                      <p key={n} className={`rounded-xl px-3 py-2 text-center text-[12.5px] ${dark ? 'bg-white/10 text-[#b9f6ca]' : 'bg-emerald-50 text-[#128c7e]'}`}>
                        {n}
                      </p>
                    ))}
                    <p className={`text-center text-[12.5px] italic ${dark ? 'text-emerald-100/65' : 'text-[#4b6358]'}`}>Best for {plan.bestFor}</p>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ Every feature, one platform ═══════════════ */
const ALL_FEATURES = [
  { icon: ShieldCheck, t: 'Official WhatsApp API', d: 'Direct Meta integration with Embedded Signup.' },
  { icon: Bot, t: 'AI Chatbot', d: 'Answers FAQs and qualifies leads 24×7.' },
  { icon: Users, t: 'Shared Team Inbox', d: 'Many agents on one WhatsApp number.' },
  { icon: ArrowRightLeft, t: 'Chat Transfer', d: 'Hand any chat to the right teammate.' },
  { icon: Contact, t: 'Lead Management', d: 'Tags, assignment and lead routing.' },
  { icon: Megaphone, t: 'Bulk Campaigns', d: 'Images, videos, PDFs and buttons.' },
  { icon: CalendarClock, t: 'Campaign Scheduling', d: 'Send at the right time, automatically.' },
  { icon: Workflow, t: 'Automation Flows', d: 'Keyword triggers, replies and follow-ups.' },
  { icon: FileText, t: 'Template Management', d: 'Create Meta-approved templates easily.' },
  { icon: FileSpreadsheet, t: 'Google Sheets', d: 'Log leads and run campaigns from live sheets.' },
  { icon: Webhook, t: 'Webhooks & REST APIs', d: 'Connect your CRM, website and tools.' },
  { icon: BarChart3, t: 'Analytics & Reports', d: 'Delivered, read and reply rates, exportable.' },
];

export function Included({ onBookDemo }: { onBookDemo: () => void }) {
  return (
    <section id="all-features" className="relative overflow-hidden bg-white px-5 py-28 md:py-36">
      <div className="auto-dots pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal className="text-center">
          <Eyebrow>Everything included</Eyebrow>
          <h2 className={H2}>
            12 tools. <span className="auto-gradient-text">One WhatsApp platform.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[17px] text-[#4b6358] sm:text-xl">
            Stop juggling apps. Everything your sales and service teams need to win on WhatsApp lives in AllChat.
          </p>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {ALL_FEATURES.map(({ icon: I, t, d }, i) => (
            <Reveal key={t} delay={(i % 4) * 0.05} y={24}>
              <div className="group flex h-full items-start gap-3.5 rounded-2xl border border-emerald-100 bg-[#f8fefb] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#25d366]/50 hover:bg-white hover:shadow-[0_20px_40px_-24px_rgba(7,94,84,0.45)] sm:p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#25d366] to-[#128c7e] shadow-lg shadow-emerald-500/25 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                  <I className="h-5 w-5 text-white" />
                </span>
                <span>
                  <span className="block text-[15.5px] font-bold text-[#06231a]">{t}</span>
                  <span className="mt-0.5 block text-[13.5px] leading-snug text-[#4b6358]">{d}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button onClick={onBookDemo} className="auto-btn-primary inline-flex items-center gap-2">
            <CalendarCheck className="h-4 w-4" /> Book Free Demo
          </button>
          <a href="#pricing" className="auto-btn-ghost inline-flex items-center gap-2">
            See plans <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════ FAQ ═══════════════ */
export function FAQ() {
  const [open, setOpen] = useState(-1);
  return (
    <section id="faq" className="relative bg-white px-5 pb-28 md:pb-36">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className={H2}>
            Frequently asked <span className="auto-gradient-text">questions.</span>
          </h2>
        </Reveal>
        <div className="mt-12 space-y-3">
          {faqItems.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 0.04}>
                <div className={`auto-card overflow-hidden transition-colors ${isOpen ? '!border-[#25d366]/50' : ''}`}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  >
                    <span className="auto-display text-[17px] tracking-[-0.01em] sm:text-[19px]">{item.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50"
                    >
                      <Plus className="h-4 w-4 text-[#128c7e]" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-[16px] leading-relaxed text-[#4b6358]">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════ Final CTA — the chat plays out as you scroll in ═══════════════ */
export function FinalCTA({ onBookDemo }: { onBookDemo: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  const scale = useTransform(p, [0, 0.6], [0.9, 1]);
  const radius = useTransform(p, [0, 0.6], [72, 40]);
  const glowX = useTransform(p, [0, 1], ['20%', '75%']);

  return (
    <section ref={ref} id="demo" className="bg-white px-3 pb-6 pt-10 sm:px-6">
      <motion.div
        style={reduce ? { borderRadius: 40 } : { scale, borderRadius: radius }}
        className="auto-deep relative mx-auto max-w-7xl overflow-hidden"
      >
        {/* backdrop */}
        <div className="auto-grid-lines pointer-events-none absolute inset-0 opacity-20" />
        <motion.div
          style={{ left: glowX }}
          className="pointer-events-none absolute top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,211,102,0.35),transparent_62%)]"
        />
        <div className="auto-float-slow pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl" />

        <div className="relative grid items-center gap-14 px-6 py-20 sm:px-12 md:py-24 xl:grid-cols-[1.1fr_1fr] xl:gap-12 lg:px-16">
          {/* copy */}
          <div className="text-center xl:text-left">
            <Eyebrow dark>Get started today</Eyebrow>
            <h2 className="auto-display text-[40px] leading-[1.02] text-white sm:text-6xl xl:text-[68px]">
              Your next buyer
              <br />
              <span className="auto-gradient-text-light">is already typing.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-emerald-50/80 sm:text-lg xl:mx-0">
              Reply in seconds, not hours. Start on the official WhatsApp Business API with AI automation and turn
              every chat into a sales-ready lead.
            </p>

            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center xl:justify-start">
              <button
                onClick={onBookDemo}
                className="auto-pulse group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-[15px] font-bold text-[#075e54] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.45)] transition hover:-translate-y-0.5"
              >
                <CalendarCheck className="h-4 w-4" /> Book Free Demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href={WHATSAPP_NUMBER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-8 py-4 text-[15px] font-bold text-white backdrop-blur transition hover:bg-white/10"
              >
                <WhatsAppIcon className="h-4 w-4" /> Chat with Sales
              </a>
            </div>

            <ul className="mt-10 grid gap-3 text-left mx-auto max-w-2xl text-[14px] text-emerald-50/85 sm:grid-cols-3 sm:gap-4 xl:mx-0">
              {[
                { icon: ShieldCheck, t: 'Official Meta Tech Provider' },
                { icon: Headset, t: '24/7 support' },
                { icon: Sparkles, t: 'Instant setup' },
              ].map(({ icon: I, t }) => (
                <li
                  key={t}
                  className="flex items-center justify-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 px-3 py-3 xl:justify-start"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#25d366]/20">
                    <I className="h-4 w-4 text-[#b9f6ca]" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* live chat */}
          <CtaChat p={p} reduce={!!reduce} />
        </div>
      </motion.div>
    </section>
  );
}

function CtaChat({ p, reduce }: { p: MotionValue<number>; reduce: boolean }) {
  const tilt = useTransform(p, [0, 0.7], [10, 0]);
  return (
    <motion.div
      style={reduce ? undefined : { rotateY: tilt, transformPerspective: 1200 }}
      className="relative mx-auto w-full max-w-[400px] text-[#111b21]"
    >
      <div className="overflow-hidden rounded-[32px] border border-white/15 bg-white shadow-[0_50px_100px_-30px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-3 bg-gradient-to-r from-[#075e54] to-[#128c7e] px-5 py-3.5 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
            <WhatsAppIcon className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[14px] font-semibold">Your Dealership</span>
            <span className="block text-[11px] text-emerald-100">Powered by AllChat</span>
          </span>
          <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold">Online</span>
        </div>

        <div className="auto-chat-bg relative flex h-[390px] flex-col gap-2.5 overflow-hidden p-4">
          <Beat p={p} at={0.12} until={0.24} reduce={reduce} className="self-start">
            <span className="auto-typing inline-flex rounded-2xl rounded-tl-sm bg-white px-3 py-3 shadow-sm">
              <span />
              <span />
              <span />
            </span>
          </Beat>
          <Beat
            p={p}
            at={0.24}
            reduce={reduce}
            className="max-w-[80%] self-start rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-[13px] shadow-sm"
          >
            Hi! Is the new SUV available in my city? 🚙
            <span className="mt-0.5 block text-right text-[9.5px] text-[#667781]">9:41 PM</span>
          </Beat>
          <Beat p={p} at={0.34} reduce={reduce} className="self-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#075e54] px-3 py-1 text-[10.5px] font-semibold text-white shadow">
              <Bot className="h-3.5 w-3.5 text-[#25d366]" /> AI replied in 0.8s
            </span>
          </Beat>
          <Beat
            p={p}
            at={0.42}
            reduce={reduce}
            className="max-w-[85%] self-end rounded-2xl rounded-tr-sm bg-[#dcf8c6] p-1.5 text-[13px] shadow-sm"
          >
            <span className="flex items-center gap-2.5 rounded-xl bg-white p-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#ff3b30]/10">
                <FileText className="h-5 w-5 text-[#ff3b30]" />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-semibold">SUV_Brochure.pdf</span>
                <span className="block text-[10.5px] text-[#667781]">Prices, variants &amp; offers</span>
              </span>
            </span>
            <span className="block px-1.5 pt-1.5">Yes, it is! Here&apos;s the brochure with all variants. 👋</span>
            <span className="block px-1.5 text-right text-[9.5px] text-[#667781]">
              9:41 PM <span className="text-[#34b7f1]">✓✓</span>
            </span>
          </Beat>
          <Beat
            p={p}
            at={0.54}
            reduce={reduce}
            className="max-w-[80%] self-start rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-[13px] shadow-sm"
          >
            Perfect. Can someone call me tomorrow? 📞
            <span className="mt-0.5 block text-right text-[9.5px] text-[#667781]">9:42 PM</span>
          </Beat>
          <Beat p={p} at={0.64} reduce={reduce} className="self-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[10.5px] font-semibold text-[#075e54] shadow">
              <Tag className="h-3.5 w-3.5 text-[#25d366]" /> Hot lead · Assigned to Rahul (Sales)
            </span>
          </Beat>
        </div>

        <div className="flex items-center gap-2 border-t border-emerald-50 bg-white p-3">
          <span className="flex-1 rounded-full bg-gray-50 px-4 py-2 text-xs text-gray-400">Type a message…</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25d366]">
            <Send className="h-3.5 w-3.5 text-white" />
          </span>
        </div>
      </div>

      {/* floating result chip */}
      <Beat
        p={p}
        at={0.72}
        reduce={reduce}
        className="absolute -bottom-6 -left-3 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-[#06231a] shadow-2xl sm:-left-8"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#25d366] to-[#075e54]">
          <Check className="h-4 w-4 text-white" />
        </span>
        <span>
          <span className="block text-[11px] text-[#4b6358]">Lead captured</span>
          <span className="block text-[14px] font-bold">while you were offline</span>
        </span>
      </Beat>
    </motion.div>
  );
}

/** Appears at `at` (and optionally collapses at `until`) of the CTA's scroll progress. */
function Beat({
  p,
  at,
  until,
  reduce,
  className,
  children,
}: {
  p: MotionValue<number>;
  at: number;
  until?: number;
  reduce: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const end = until ?? 2;
  const opacity = useTransform(p, [at, at + 0.05, end - 0.03, end], [0, 1, 1, 0]);
  const y = useTransform(p, [at, at + 0.06], [16, 0]);
  const scale = useTransform(p, [at, at + 0.06], [0.94, 1]);
  const display = useTransform(p, (v) => (v >= end ? 'none' : 'block'));
  if (reduce) return until ? null : <div className={className}>{children}</div>;
  return (
    <motion.div style={{ opacity, y, scale, display }} className={className}>
      {children}
    </motion.div>
  );
}
