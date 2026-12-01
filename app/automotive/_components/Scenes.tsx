'use client';

import { useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowRightLeft,
  BarChart3,
  Contact,
  Bot,
  CheckCheck,
  Clock,
  FileSpreadsheet,
  Image as ImageIcon,
  Megaphone,
  MessageSquarePlus,
  Plug,
  Send,
  ShieldCheck,
  Tag,
  UserCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { CarArt, Eyebrow, H2, ScrollHint, WhatsAppIcon, useDirectProgress, useFitBox, useLite } from './primitives';
import { StepCaptions, type Step } from './PhoneAssembly';

/* ───────────── shared helpers ───────────── */
function useSceneProgress(ref: React.RefObject<HTMLElement | null>) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });
  const done = useMotionValue(1);
  // Phones follow the finger directly; a spring on touch scrolling reads as lag.
  const lite = useLite();
  const direct = useDirectProgress(scrollYProgress);
  return { p: reduce ? done : lite ? direct : smooth, reduce, lite };
}

function useStep(p: MotionValue<number>, edges: number[], initial: number) {
  const [step, setStep] = useState(initial);
  useMotionValueEvent(p, 'change', (v) => {
    let s = 0;
    edges.forEach((e, i) => {
      if (v >= e) s = i + 1;
    });
    setStep((prev) => (prev === s ? prev : s));
  });
  return step;
}

/* Animates a child in over [a, b] of the scene progress. */
function Piece({
  p,
  range,
  from = { y: 40 },
  className,
  children,
  style,
}: {
  p: MotionValue<number>;
  range: [number, number];
  from?: { x?: number; y?: number; scale?: number; rotate?: number };
  className?: string;
  children?: ReactNode;
  style?: React.CSSProperties;
}) {
  const opacity = useTransform(p, range, [0, 1]);
  const x = useTransform(p, range, [from.x ?? 0, 0]);
  const y = useTransform(p, range, [from.y ?? 0, 0]);
  const scale = useTransform(p, range, [from.scale ?? 1, 1]);
  const rotate = useTransform(p, range, [from.rotate ?? 0, 0]);
  return (
    <motion.div className={className} style={{ ...style, opacity, x, y, scale, rotate }}>
      {children}
    </motion.div>
  );
}

function Num({ p, range, to }: { p: MotionValue<number>; range: [number, number]; to: number }) {
  const val = useTransform(p, range, [0, to]);
  const rounded = useTransform(val, (v) => Math.round(v).toLocaleString('en-IN'));
  return <motion.span className="tabular-nums">{rounded}</motion.span>;
}

/* ═══════════════════════════════════════════════════════════
   1. WHY ALLCHAT — six tools fly in and dock around one hub
   ═══════════════════════════════════════════════════════════ */
const WHY: { icon: LucideIcon; title: string; desc: string; from: { x: number; y: number; rotate: number } }[] = [
  { icon: ShieldCheck, title: 'Official WhatsApp API', desc: 'Direct Meta integration', from: { x: -520, y: -300, rotate: -18 } },
  { icon: Bot, title: 'AI Chatbot', desc: 'Instant replies, 24×7', from: { x: -640, y: -60, rotate: 12 } },
  { icon: Users, title: 'Shared Team Inbox', desc: 'Many agents, one number', from: { x: -600, y: 160, rotate: -10 } },
  { icon: ArrowRightLeft, title: 'Chat Transfer', desc: 'Hand chats to the right person', from: { x: -480, y: 360, rotate: 8 } },
  { icon: Megaphone, title: 'Bulk Campaigns', desc: 'Offers with live reports', from: { x: 520, y: -300, rotate: 16 } },
  { icon: Contact, title: 'Lead Management', desc: 'Tags, stages & routing', from: { x: 640, y: -40, rotate: -14 } },
  { icon: Plug, title: 'Sheets & CRM', desc: 'Google Sheets, APIs, webhooks', from: { x: 600, y: 180, rotate: 10 } },
  { icon: BarChart3, title: 'Real-Time Analytics', desc: 'Sent, delivered, read, replies', from: { x: 500, y: 360, rotate: -8 } },
];
const ROW_CLASS: Record<number, string> = { 1: 'lg:row-start-1', 2: 'lg:row-start-2', 3: 'lg:row-start-3', 4: 'lg:row-start-4' };
const WHY_START = 0.08;
const WHY_STEP = 0.08;
const WHY_DOCKED = WHY_START + WHY_STEP * 7 + 0.14; // 0.78

export function WhyHub({ onBookDemo }: { onBookDemo?: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { p, reduce, lite } = useSceneProgress(ref);
  const hubScale = useTransform(p, [0, WHY_START, WHY_DOCKED, 0.9], [0.5, 0.8, 0.9, 1]);
  const hubGlow = useTransform(p, [WHY_DOCKED, 0.92], [0, 1]);
  const hubShadow = useTransform(hubGlow, (g) => `0 0 ${20 + g * 70}px rgba(37,211,102,${0.25 + g * 0.45})`);
  const ringScale = useTransform(p, [WHY_DOCKED, 0.95], [0.6, 1.25]);
  const ringOpacity = useTransform(p, [WHY_DOCKED, 0.86, 0.98], [0, 0.6, 0]);
  const docked = useTransform(p, [0, WHY_DOCKED, 0.9], [0, 0, 1]);
  const dockedCount = useTransform(p, (v) => {
    const n = WHY.filter((_, i) => v >= WHY_START + i * WHY_STEP + 0.1).length;
    return `${n}/${WHY.length}`;
  });

  return (
    <section ref={ref} id="why"
      data-scene className={`auto-mesh relative ${reduce ? '' : 'h-[340vh] lg:h-[440vh]'}`}>
      <div className={`${reduce ? 'relative py-24' : 'sticky top-0 h-[100svh]'} overflow-hidden`}>
        <div className="auto-dots pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-4 pt-14">
          <div className="text-center">
            <Eyebrow>Why AllChat?</Eyebrow>
            <h2 className={`${H2} mx-auto max-w-3xl`}>
              One platform. <span className="auto-gradient-text">Every customer conversation.</span>
            </h2>
            <p className="mx-auto mt-4 hidden max-w-2xl text-[17px] text-[#4b6358] sm:block [@media(max-height:760px)]:!hidden">
              Whether you&apos;re generating leads, sending promotions or supporting customers, your entire team works
              from one centralized WhatsApp workspace.
            </p>
          </div>

          <div className="relative mt-6 grid w-full grid-cols-2 items-center gap-2.5 sm:mt-8 sm:gap-3 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-16 lg:gap-y-3">
            {/* hub (centre column on desktop, top row on mobile) */}
            <div className="col-span-2 flex justify-center lg:col-span-1 lg:col-start-2 lg:row-span-4 lg:row-start-1">
              <motion.div style={{ scale: hubScale }} className="relative flex h-24 w-24 items-center justify-center sm:h-36 sm:w-36">
                <motion.span
                  style={{ scale: ringScale, opacity: ringOpacity }}
                  className="absolute inset-[-40%] rounded-full border-2 border-[#25d366]"
                />
                {[0, 1].map((i) => (
                  <span
                    key={i}
                    className="absolute rounded-full border border-[#25d366]/25"
                    style={{ inset: `${-18 - i * 18}%` }}
                  />
                ))}
                <motion.div
                  style={{ boxShadow: lite ? '0 0 40px rgba(37,211,102,0.45)' : hubShadow }}
                  className="relative flex h-full w-full flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#25d366] to-[#075e54] text-white"
                >
                  <WhatsAppIcon className="h-9 w-9 sm:h-14 sm:w-14" />
                  <motion.span className="mt-1 hidden text-[11px] font-bold tabular-nums sm:block">{dockedCount}</motion.span>
                </motion.div>
              </motion.div>
            </div>

            {WHY.map((c, i) => {
              const s = WHY_START + i * WHY_STEP;
              const left = i < 4;
              return (
                <WhyCard
                  key={c.title}
                  p={p}
                  range={[s, s + 0.16]}
                  docked={docked}
                  card={c}
                  left={left}
                  lite={lite}
                  className={left ? 'lg:col-start-1' : 'lg:col-start-3'}
                  row={(i % 4) + 1}
                />
              );
            })}
          </div>
          {onBookDemo && <DockedCta p={p} onBookDemo={onBookDemo} />}
        </div>
        {!reduce && <ScrollHint p={p} label={lite ? 'Swipe up to assemble' : 'Scroll to assemble'} />}
      </div>
    </section>
  );
}

function DockedCta({ p, onBookDemo }: { p: MotionValue<number>; onBookDemo: () => void }) {
  const opacity = useTransform(p, [0.84, 0.9], [0, 1]);
  const y = useTransform(p, [0.84, 0.9], [20, 0]);
  const pointerEvents = useTransform(p, (v) => (v > 0.86 ? 'auto' : 'none'));
  return (
    <motion.div style={{ opacity, y, pointerEvents }} className="mt-8 hidden justify-center md:flex">
      <button onClick={onBookDemo} className="auto-btn-primary inline-flex items-center gap-2 !py-3 text-[14px]">
        Get all 8 in one platform · Book Free Demo
      </button>
    </motion.div>
  );
}

function WhyCard({
  p,
  range,
  docked,
  card,
  left,
  lite,
  className,
  row,
}: {
  p: MotionValue<number>;
  range: [number, number];
  docked: MotionValue<number>;
  card: (typeof WHY)[number];
  left: boolean;
  lite: boolean;
  className: string;
  row: number;
}) {
  const Icon = card.icon;
  const opacity = useTransform(p, [range[0], range[0] + 0.05], [0, 1]);
  // smaller fly-in distances on phones keep the motion readable on a narrow screen
  const k = lite ? 0.45 : 1;
  const x = useTransform(p, range, [card.from.x * k, 0]);
  const y = useTransform(p, range, [card.from.y * k, 0]);
  const rotate = useTransform(p, range, [card.from.rotate, 0]);
  const scale = useTransform(p, range, [1.25, 1]);
  const blur = useTransform(p, range, ['blur(8px)', 'blur(0px)']);
  const settle = useTransform(p, [range[1] - 0.02, range[1] + 0.02], [0, 1]);
  const border = useTransform(settle, (v) => `rgba(37,211,102,${0.15 + v * 0.45})`);
  return (
    <motion.div
      style={{ opacity, x, y, rotate, scale, filter: lite ? 'none' : blur, borderColor: border }}
      className={`relative rounded-2xl border bg-white p-3 shadow-[0_20px_40px_-24px_rgba(7,94,84,0.45)] sm:p-4 ${className} ${ROW_CLASS[row]}`}
    >
      {/* connector to the hub (desktop) */}
      <motion.span
        style={{ scaleX: docked }}
        className={`absolute top-1/2 hidden h-[2px] w-16 bg-gradient-to-r from-[#25d366] to-[#128c7e] lg:block ${
          left ? '-right-16 origin-left' : '-left-16 origin-right'
        }`}
      />
      <div className={`flex items-center gap-3 ${left ? 'lg:flex-row-reverse lg:text-right' : ''}`}>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-100 to-emerald-50 sm:h-11 sm:w-11">
          <Icon className="h-5 w-5 text-[#128c7e]" />
        </div>
        <div className="min-w-0">
          <div className="auto-display text-[13px] font-bold leading-tight tracking-[-0.01em] sm:text-[16px]">{card.title}</div>
          <div className="mt-0.5 hidden text-[12.5px] text-[#4b6358] sm:block [@media(max-height:820px)]:!hidden">{card.desc}</div>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   2. CAMPAIGN STUDIO — a broadcast assembles, then lands
   ═══════════════════════════════════════════════════════════ */
const CAMPAIGN_STEPS: Step[] = [
  { kicker: 'Campaign studio', title: 'Build a campaign. Watch it land.', desc: 'Compose, target and send a rich WhatsApp broadcast in minutes.' },
  { kicker: 'Piece 01', title: 'Start with a rich header.', desc: 'Images, videos or PDFs make every launch look premium.', chips: ['Images', 'Videos', 'PDF brochures'] },
  { kicker: 'Piece 02', title: 'Write once. Personalise for all.', desc: 'Variables drop each buyer’s name and model into the message automatically.', chips: ['Template management', 'Personalisation'] },
  { kicker: 'Piece 03', title: 'Add buttons that convert.', desc: 'Quick replies and links turn a read into a reply.', chips: ['Quick replies', 'Call-to-action links'] },
  { kicker: 'Piece 04', title: 'Pick your audience.', desc: 'Import contacts from Excel, Google Sheets, your CRM or APIs.', chips: ['Excel import', 'Google Sheets', 'Tags & segments'] },
  { kicker: 'Live', title: 'Send. Track every tick.', desc: 'Sent, delivered, read and replies, updated in real time.', chips: ['Bulk campaigns', 'Scheduling', 'Live reports', 'Exportable reports'], final: true },
];
const C = { header: [0.08, 0.2], body: [0.22, 0.38], buttons: [0.4, 0.5], audience: [0.52, 0.62], send: [0.64, 0.7], deliver: [0.7, 0.95] } as const;
const BODY_TEXT = 'Hi Priya 👋 The all-new Elevate has arrived at our showroom. Get special launch benefits this month only.';

export function CampaignScene({ onBookDemo }: { onBookDemo?: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { p, reduce, lite } = useSceneProgress(ref);
  const step = useStep(p, [C.header[0], C.body[0], C.buttons[0], C.audience[0], C.send[0]], reduce ? 5 : 0);
  const stageRef = useRef<HTMLDivElement>(null);
  const scale = useFitBox(stageRef, 560, 640);

  const [chars, setChars] = useState(reduce ? BODY_TEXT.length : 0);
  useMotionValueEvent(p, 'change', (v) => {
    const t = Math.min(1, Math.max(0, (v - C.body[0]) / (C.body[1] - C.body[0])));
    const n = Math.round(t * BODY_TEXT.length);
    setChars((prev) => (prev === n ? prev : n));
  });

  const composerScale = useTransform(p, [C.send[0], C.send[1]], [1, 0.92]);
  const sendBtnBg = useTransform(p, [C.send[0], C.send[0] + 0.02], ['#cbd5d1', '#25d366']);
  const flyY = useTransform(p, [C.send[0], C.send[1]], [0, -30]);

  return (
    <section ref={ref} id="campaigns"
      data-scene className={`relative bg-white ${reduce ? '' : 'h-[380vh] lg:h-[480vh]'}`}>
      <div className={`${reduce ? 'relative py-24' : 'sticky top-0 h-[100svh]'} overflow-hidden`}>
        <div className="auto-grid-lines pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col px-5 pb-4 pt-[72px] lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-8 lg:px-8 lg:pt-0">
          <div className="relative z-10 shrink-0 lg:min-h-[300px]">
            <StepCaptions steps={CAMPAIGN_STEPS} step={step} segments={5} dark={false} onBookDemo={onBookDemo} ctaLabel="Launch your first campaign" />
          </div>

          <div ref={stageRef} className="relative mt-3 flex min-h-0 flex-1 items-center justify-center lg:mt-0 lg:h-full">
            <div style={{ width: 560 * scale, height: 640 * scale }} className="relative shrink-0">
            <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }} className="absolute left-0 top-0 h-[640px] w-[560px]">
              {/* composer */}
              <motion.div style={{ scale: composerScale, y: flyY }} className="auto-card absolute left-0 top-0 w-[330px] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
                      <Send className="h-4 w-4 text-[#128c7e]" />
                    </span>
                    New Campaign
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-[#128c7e]">Meta approved</span>
                </div>

                <div className="rounded-2xl bg-[#ece5dd] p-3">
                  <div className="rounded-xl rounded-tr-sm bg-[#dcf8c6] p-1.5 shadow-sm">
                    {/* header */}
                    <div className="relative h-[112px] overflow-hidden rounded-lg border-2 border-dashed border-[#128c7e]/30">
                      <div className="absolute inset-0 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#128c7e]/60">
                        <ImageIcon className="h-4 w-4" /> Header media
                      </div>
                      <Piece p={p} range={[C.header[0], C.header[1]]} from={{ y: -120, scale: 1.2, rotate: -6 }} className="absolute inset-0">
                        <CarArt className="h-full w-full" />
                      </Piece>
                    </div>
                    {/* body */}
                    <div className="min-h-[74px] px-1.5 pb-1 pt-2 text-[12.5px] leading-snug text-[#111b21]">
                      {chars === 0 ? (
                        <span className="text-[#667781]">Message body…</span>
                      ) : (
                        <>
                          <span>{BODY_TEXT.slice(0, chars)}</span>
                          {chars < BODY_TEXT.length && <span className="ml-0.5 inline-block h-3.5 w-[2px] animate-pulse bg-[#128c7e] align-middle" />}
                        </>
                      )}
                    </div>
                    <div className="px-1.5 pb-1 text-right text-[9px] text-[#667781]">11:00 AM</div>
                  </div>
                  {/* buttons */}
                  <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                    {['View Offer', 'Talk to Sales'].map((b, i) => (
                      <Piece key={b} p={p} range={[C.buttons[0] + i * 0.03, C.buttons[1] + i * 0.03]} from={{ y: 24, scale: 0.8 }}>
                        <div className="rounded-lg bg-white py-2 text-center text-[11px] font-semibold text-[#128c7e] shadow-sm">{b}</div>
                      </Piece>
                    ))}
                  </div>
                </div>

                {/* audience */}
                <Piece p={p} range={[C.audience[0], C.audience[1]]} from={{ x: -40 }} className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-100 bg-[#f8fefb] p-2.5">
                  <FileSpreadsheet className="h-4 w-4 text-[#128c7e]" />
                  <div className="min-w-0 flex-1 text-[11.5px]">
                    <div className="font-semibold">Showroom visitors · Oct</div>
                    <div className="text-[#4b6358]">Imported from Google Sheets</div>
                  </div>
                  <span className="rounded-full bg-[#25d366]/15 px-2 py-0.5 text-[11px] font-bold text-[#075e54]">
                    <Num p={p} range={[C.audience[0], C.audience[1]]} to={5000} />
                  </span>
                </Piece>

                <motion.div style={{ background: sendBtnBg }} className="mt-3 flex items-center justify-center gap-2 rounded-xl py-2.5 text-[13px] font-semibold text-white">
                  <Send className="h-4 w-4" /> Launch Campaign
                </motion.div>
              </motion.div>

              {/* delivery wall */}
              <div className="absolute right-0 top-[90px] w-[250px]">
                <Piece p={p} range={[C.send[0], C.send[1]]} from={{ x: 40 }} className="auto-card p-4">
                  <div className="mb-3 flex items-center justify-between text-[12px] font-bold">
                    Live delivery
                    <span className="flex items-center gap-1 text-[10px] font-semibold text-[#128c7e]">
                      <span className="auto-pulse h-1.5 w-1.5 rounded-full bg-[#25d366]" /> Live
                    </span>
                  </div>
                  <div className="grid grid-cols-8 gap-1.5">
                    {Array.from({ length: 40 }).map((_, i) => (
                      <Dot key={i} p={p} at={C.deliver[0] + (i / 40) * (C.deliver[1] - C.deliver[0] - 0.05)} read={i % 5 !== 3} />
                    ))}
                  </div>
                  <div className="mt-4 space-y-2.5">
                    {[
                      { l: 'Sent', to: 5000, r: [C.send[1], C.deliver[0] + 0.08] as [number, number] },
                      { l: 'Delivered', to: 4950, r: [C.deliver[0], C.deliver[0] + 0.14] as [number, number] },
                      { l: 'Read', to: 4200, r: [C.deliver[0] + 0.05, C.deliver[0] + 0.2] as [number, number] },
                      { l: 'Replies', to: 1120, r: [C.deliver[0] + 0.1, C.deliver[1]] as [number, number] },
                    ].map((s) => (
                      <Stat key={s.l} p={p} label={s.l} to={s.to} range={s.r} />
                    ))}
                  </div>
                </Piece>
              </div>

              {/* incoming replies */}
              {[
                { t: 'Interested! Share the offer 🙌', n: 'Rohan', top: 480, x: 30 },
                { t: 'Can someone call me?', n: 'Meera', top: 540, x: 250 },
              ].map((r, i) => (
                <Piece
                  key={r.n}
                  p={p}
                  range={[C.deliver[0] + 0.12 + i * 0.06, C.deliver[0] + 0.2 + i * 0.06]}
                  from={{ y: 40, scale: 0.85 }}
                  className="absolute w-[230px] rounded-2xl rounded-tl-sm bg-white p-3 text-[12px] shadow-[0_16px_40px_-18px_rgba(7,94,84,0.5)]"
                  style={{ top: r.top, left: r.x }}
                >
                  <div className="mb-0.5 text-[10.5px] font-bold text-[#128c7e]">{r.n} replied</div>
                  {r.t}
                </Piece>
              ))}
            </div>
            </div>
          </div>
        </div>
        {!reduce && <ScrollHint p={p} label={lite ? 'Swipe up to continue' : 'Scroll to build the campaign'} />}
      </div>
    </section>
  );
}

function Dot({ p, at, read }: { p: MotionValue<number>; at: number; read: boolean }) {
  const delivered = useTransform(p, [at, at + 0.01], [0, 1]);
  const readOp = useTransform(p, [at + 0.06, at + 0.07], [0, read ? 1 : 0]);
  return (
    <span className="relative block aspect-square rounded-full bg-emerald-100">
      <motion.span style={{ opacity: delivered, scale: delivered }} className="absolute inset-0 rounded-full bg-[#9be7b8]" />
      <motion.span style={{ opacity: readOp }} className="absolute inset-0 rounded-full bg-[#25d366]" />
    </span>
  );
}

function Stat({ p, label, to, range }: { p: MotionValue<number>; label: string; to: number; range: [number, number] }) {
  const width = useTransform(p, range, ['0%', `${(to / 5000) * 100}%`]);
  return (
    <div>
      <div className="mb-1 flex justify-between text-[11px]">
        <span className="flex items-center gap-1 text-[#4b6358]">
          {label === 'Read' ? <CheckCheck className="h-3 w-3 text-[#34b7f1]" /> : null}
          {label}
        </span>
        <span className="font-bold">
          <Num p={p} range={range} to={to} />
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-emerald-50">
        <motion.div style={{ width }} className="h-full rounded-full bg-gradient-to-r from-[#25d366] to-[#128c7e]" />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   3. WORKFLOW — an automation snaps together node by node
   ═══════════════════════════════════════════════════════════ */
const FLOW: { icon: LucideIcon; kind: string; title: string; sub: string; x: number; y: number }[] = [
  { icon: MessageSquarePlus, kind: 'Trigger', title: 'Keyword received', sub: 'Customer types “Price”', x: 20, y: 10 },
  { icon: Bot, kind: 'AI reply', title: 'Send price list', sub: 'With brochure PDF', x: 270, y: 110 },
  { icon: Tag, kind: 'Action', title: 'Tag as Hot lead', sub: 'Model: Elevate', x: 20, y: 210 },
  { icon: UserCheck, kind: 'Action', title: 'Assign agent', sub: 'Rahul · Sales team', x: 270, y: 310 },
  { icon: FileSpreadsheet, kind: 'Integration', title: 'Log to Google Sheets', sub: 'Row added to Leads', x: 20, y: 410 },
  { icon: Clock, kind: 'Follow-up', title: 'Wait 3 days', sub: 'Then send a follow-up', x: 270, y: 510 },
];
const NODE_W = 230;
const NODE_H = 76;
const F_START = 0.08;
const F_STEP = 0.12;
const FLOW_STEPS: Step[] = [
  { kicker: 'Automation builder', title: 'Automations that build themselves.', desc: 'Scroll to snap together a real dealership workflow, one block at a time.' },
  { kicker: 'Block 01', title: 'A buyer types “Price”.', desc: 'Keywords, forms, CRM events or Google Sheets can all start a flow.' },
  { kicker: 'Block 02', title: 'AI answers instantly.', desc: 'The price list and brochure go out in seconds, day or night.' },
  { kicker: 'Block 03', title: 'The lead gets tagged.', desc: 'Tags keep every inquiry organised by model, intent and stage.' },
  { kicker: 'Block 04', title: 'Routed to the right person.', desc: 'Leads are assigned to your sales reps automatically.' },
  { kicker: 'Block 05', title: 'Logged, no data entry.', desc: 'Every lead lands in your Google Sheet or CRM on its own.' },
  { kicker: 'Block 06', title: 'Follow-ups on autopilot.', desc: 'Nobody slips through the cracks after the first chat.', chips: ['Automation flows', 'Tags', 'Auto-assign', 'Chat transfer', 'Google Sheets', 'Follow-ups'], final: true },
];

export function WorkflowScene({ onBookDemo }: { onBookDemo?: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { p, reduce, lite } = useSceneProgress(ref);
  const step = useStep(p, FLOW.map((_, i) => F_START + i * F_STEP), reduce ? FLOW.length : 0);
  const stageRef = useRef<HTMLDivElement>(null);
  const scale = useFitBox(stageRef, 520, 600);
  const pulse = useTransform(p, [F_START + FLOW.length * F_STEP, 1], [0, 1]);

  return (
    <section ref={ref} id="automation"
      data-scene className={`auto-deep relative ${reduce ? '' : 'h-[380vh] lg:h-[480vh]'}`}>
      <div className={`${reduce ? 'relative py-24' : 'sticky top-0 h-[100svh]'} overflow-hidden`}>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.09)_1px,transparent_0)] [background-size:24px_24px]" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col px-5 pb-4 pt-[72px] lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-8 lg:px-8 lg:pt-0">
          <div className="relative z-10 shrink-0 lg:min-h-[300px]">
            <StepCaptions steps={FLOW_STEPS} step={step} segments={FLOW.length} onBookDemo={onBookDemo} ctaLabel="Automate my dealership" />
          </div>
          <div ref={stageRef} className="relative mt-3 flex min-h-0 flex-1 items-center justify-center lg:mt-0 lg:h-full">
            <div style={{ width: 520 * scale, height: 600 * scale }} className="relative shrink-0">
            <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }} className="absolute left-0 top-0 h-[600px] w-[520px]">
              <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 520 600" aria-hidden>
                {FLOW.slice(0, -1).map((n, i) => {
                  const m = FLOW[i + 1];
                  const x1 = n.x + NODE_W / 2;
                  const y1 = n.y + NODE_H;
                  const x2 = m.x + NODE_W / 2;
                  const y2 = m.y;
                  const d = `M${x1} ${y1} C ${x1} ${y1 + 30}, ${x2} ${y2 - 30}, ${x2} ${y2}`;
                  const s = F_START + (i + 1) * F_STEP;
                  return <Connector key={i} p={p} d={d} range={[s - 0.04, s + 0.02]} pulse={pulse} index={i} />;
                })}
              </svg>
              {FLOW.map((n, i) => (
                <FlowNode key={n.title} p={p} node={n} start={F_START + i * F_STEP} fromLeft={n.x < 100} />
              ))}
            </div>
            </div>
          </div>
        </div>
        {!reduce && <ScrollHint p={p} dark label={lite ? 'Swipe up to continue' : 'Scroll to snap it together'} />}
      </div>
    </section>
  );
}

function Connector({
  p,
  d,
  range,
  pulse,
  index,
}: {
  p: MotionValue<number>;
  d: string;
  range: [number, number];
  pulse: MotionValue<number>;
  index: number;
}) {
  const pathLength = useTransform(p, range, [0, 1]);
  // a light pulse runs down the finished flow, one connector after another
  const seg = 1 / (FLOW.length - 1);
  const dash = useTransform(pulse, [index * seg, (index + 1) * seg], [0, 1]);
  const pulseOpacity = useTransform(pulse, [index * seg, index * seg + 0.01, (index + 1) * seg - 0.01, (index + 1) * seg], [0, 1, 1, 0]);
  return (
    <>
      <motion.path d={d} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={2} />
      <motion.path d={d} fill="none" stroke="#25d366" strokeWidth={2.5} strokeLinecap="round" style={{ pathLength }} />
      <motion.path
        d={d}
        fill="none"
        stroke="#b9f6ca"
        strokeWidth={5}
        strokeLinecap="round"
        style={{ pathLength: 0.12, pathOffset: dash, opacity: pulseOpacity }}
      />
    </>
  );
}

function FlowNode({
  p,
  node,
  start,
  fromLeft,
}: {
  p: MotionValue<number>;
  node: (typeof FLOW)[number];
  start: number;
  fromLeft: boolean;
}) {
  const Icon = node.icon;
  const range: [number, number] = [start, start + 0.09];
  const opacity = useTransform(p, [start, start + 0.03], [0, 1]);
  const x = useTransform(p, range, [fromLeft ? -160 : 160, 0]);
  const y = useTransform(p, range, [-60, 0]);
  const rotate = useTransform(p, range, [fromLeft ? -12 : 12, 0]);
  const scale = useTransform(p, [start, start + 0.07, start + 0.09], [1.15, 0.97, 1]);
  const flash = useTransform(p, [start + 0.07, start + 0.09, start + 0.14], [0, 1, 0]);
  const ring = useTransform(flash, (f) => `0 0 0 ${f * 6}px rgba(37,211,102,${f * 0.35}), 0 20px 40px -20px rgba(0,0,0,0.5)`);
  return (
    <motion.div
      style={{ left: node.x, top: node.y, width: NODE_W, height: NODE_H, opacity, x, y, rotate, scale, boxShadow: ring }}
      className="absolute flex items-center gap-3 rounded-2xl border border-white/15 bg-white px-3.5 text-[#06231a]"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#25d366] to-[#075e54]">
        <Icon className="h-5 w-5 text-white" />
      </span>
      <span className="min-w-0">
        <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#128c7e]">{node.kind}</span>
        <span className="block truncate text-[14px] font-bold">{node.title}</span>
        <span className="block truncate text-[11.5px] text-[#4b6358]">{node.sub}</span>
      </span>
    </motion.div>
  );
}
