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
import { BadgeCheck, Gauge, Users, Car, Paperclip, Mic, Camera, Tag, UserCheck, Phone, Video } from 'lucide-react';
import { ArrowRight, CalendarCheck, Check } from 'lucide-react';
import { CarArt, EASE, ScrollHint, useDirectProgress, useFitBox, useLite } from './primitives';

/* Phone screen coordinate system (face-on) */
const W = 290;
const H = 600;
const SPREAD = 86; // gap between floating layers in the exploded view

/* Scroll timeline */
const INTRO_END = 0.1;
const LAND_START = 0.12;
const LAND_STEP = 0.13;
const LAYER_COUNT = 5;
const LAND_END = LAND_START + LAND_STEP * LAYER_COUNT; // 0.77
const FACE_END = 0.9;

const STEPS: Step[] = [
  {
    kicker: 'Anatomy of a lead',
    title: 'Watch a lead get built, layer by layer.',
    desc: 'Scroll down and see how AllChat turns a 2 AM WhatsApp inquiry into a qualified, assigned lead.',
  },
  {
    kicker: 'Layer 01 · Foundation',
    title: 'Official WhatsApp Business API.',
    desc: 'Built on the official Meta platform. Connect your number in minutes.',
    chips: ['Official WhatsApp API', 'Meta Embedded Signup', 'Your own number'],
  },
  {
    kicker: 'Layer 02 · Team',
    title: 'One number. Your whole team.',
    desc: 'Every salesperson and service advisor works from one shared inbox.',
    chips: ['Shared Team Inbox', 'Multi-agent live chat', 'Role-based access'],
  },
  {
    kicker: 'Layer 03 · Capture',
    title: 'A lead arrives at 2:04 AM.',
    desc: 'Buyers message when they are ready. AllChat captures and saves every inquiry, 24×7.',
    chips: ['Lead management', '24×7 lead capture', 'Contact import'],
  },
  {
    kicker: 'Layer 04 · AI',
    title: 'AI replies with a rich car card.',
    desc: 'Image, specs, price and buttons, sent instantly. No one needs to be on night shift.',
    chips: ['AI Chatbot', 'Rich media templates', 'Quick-reply buttons'],
  },
  {
    kicker: 'Layer 05 · Automation',
    title: 'Tagged, assigned, never missed.',
    desc: 'The lead is tagged hot, routed to sales and logged to your sheet automatically.',
    chips: ['Tags', 'Auto-assign', 'Chat transfer', 'Google Sheets sync'],
  },
  {
    kicker: 'Assembled',
    title: 'Every tool a dealership needs. One chat.',
    desc: 'From first message to sales-ready lead, all inside WhatsApp.',
    chips: ['Bulk campaigns', 'Automation flows', 'Team inbox', 'Chat transfer', 'Lead management', 'Google Sheets', 'Analytics'],
    final: true,
  },
];

function stepFor(p: number): number {
  if (p < LAND_START) return 0;
  if (p >= LAND_END) return STEPS.length - 1;
  return Math.min(LAYER_COUNT, Math.floor((p - LAND_START) / LAND_STEP) + 1);
}

export type Step = { kicker: string; title: string; desc: string; chips?: string[]; final?: boolean };

/** Stacked step captions; only the active one is visible. */
export function StepCaptions({
  steps,
  step,
  segments,
  dark = true,
  onBookDemo,
  ctaLabel = 'See it with your leads',
}: {
  steps: Step[];
  step: number;
  segments: number;
  dark?: boolean;
  onBookDemo?: () => void;
  ctaLabel?: string;
}) {
  return (
    <>
      <div className="mb-3 flex items-center gap-1.5 lg:mb-6">
        {Array.from({ length: segments }).map((_, i) => (
          <div key={i} className={`h-[3px] w-6 overflow-hidden rounded-full sm:w-10 ${dark ? 'bg-white/20' : 'bg-[#075e54]/15'}`}>
            <motion.div
              className="h-full origin-left rounded-full bg-[#25d366]"
              initial={false}
              animate={{ scaleX: step > i ? 1 : 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            />
          </div>
        ))}
        <span className={`ml-2 text-[11px] font-semibold tabular-nums ${dark ? 'text-white/60' : 'text-[#4b6358]'}`}>
          {Math.min(step, segments)}/{segments}
        </span>
      </div>
      <div className="grid">
        {steps.map((s, i) => {
          const active = i === step;
          return (
            <motion.div
              key={i}
              aria-hidden={!active}
              className="[grid-area:1/1]"
              initial={false}
              animate={{ opacity: active ? 1 : 0, y: active ? 0 : i < step ? -14 : 20 }}
              transition={{ duration: 0.35, ease: EASE }}
              style={{ pointerEvents: active ? 'auto' : 'none' }}
            >
              <div className={`text-[10.5px] font-bold uppercase tracking-[0.2em] sm:text-[12px] ${dark ? 'text-[#25d366]' : 'text-[#128c7e]'}`}>
                {s.kicker}
              </div>
              <h2 className={`auto-display mt-1.5 text-[22px] leading-[1.1] sm:mt-3 sm:text-5xl lg:text-[52px] ${dark ? 'text-white' : 'text-[#06231a]'}`}>
                {s.title}
              </h2>
              <p className={`mt-1.5 line-clamp-2 max-w-md text-[13.5px] leading-snug sm:mt-4 sm:line-clamp-none sm:text-lg sm:leading-relaxed ${dark ? 'text-emerald-50/75' : 'text-[#4b6358]'}`}>
                {s.desc}
              </p>
              {s.chips && (
                <div className="mt-2.5 flex max-w-lg flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                  {s.chips.map((c, ci) => (
                    <span
                      key={c}
                      className={`${ci >= 3 ? 'hidden sm:inline-flex' : 'inline-flex'} items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold sm:px-2.5 sm:py-1 sm:text-[12.5px] ${
                        dark ? 'border border-white/15 bg-white/10 text-emerald-50' : 'border border-[#d6f3df] bg-white text-[#075e54]'
                      }`}
                    >
                      <Check className="h-3 w-3 text-[#25d366]" />
                      {c}
                    </span>
                  ))}
                </div>
              )}
              {s.final && onBookDemo && (
                <button
                  onClick={onBookDemo}
                  tabIndex={active ? 0 : -1}
                  className="auto-btn-primary mt-3 inline-flex items-center gap-2 !px-4 !py-2.5 text-[13.5px] sm:mt-6 sm:!px-5 sm:!py-3 sm:text-[14px]"
                >
                  <CalendarCheck className="h-4 w-4" /> {ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </>
  );
}

export default function PhoneAssembly({ onBookDemo }: { onBookDemo?: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });
  const finished = useMotionValue(1);
  // Phones: follow the finger directly (a spring here reads as lag) and drop GPU-heavy effects.
  const lite = useLite();
  const direct = useDirectProgress(scrollYProgress);
  const p = reduce ? finished : lite ? direct : smooth;

  const [step, setStep] = useState(reduce ? STEPS.length - 1 : 0);
  useMotionValueEvent(p, 'change', (v) => {
    const s = stepFor(v);
    setStep((prev) => (prev === s ? prev : s));
  });

  const stageRef = useRef<HTMLDivElement>(null);
  // Phones get a flat phone (needs only its own size); desktop needs headroom for the 3D exploded view.
  const scale = useFitBox(stageRef, lite ? W + 16 : 420, lite ? H + 16 : 720);

  const rotateX = useTransform(p, [0, LAND_END, FACE_END], [58, 54, 0]);
  const rotateZ = useTransform(p, [0, INTRO_END, LAND_END, FACE_END], [-44, -32, -28, 0]);
  const stageScale = useTransform(p, [0, INTRO_END, LAND_END, FACE_END], [0.72, 0.86, 0.9, 1]);
  const stageY = useTransform(p, [0, LAND_END, FACE_END], [150, 70, 0]);
  const glow = useTransform(p, [LAND_END, FACE_END, 1], [0.45, 0.9, 1]);
  const shadowOpacity = useTransform(p, [LAND_END, FACE_END], [0.7, 0]);

  return (
    <section
      ref={ref}
      id="anatomy"
      data-scene
      aria-label="How AllChat turns an inquiry into a lead"
      className={`auto-deep relative ${reduce ? '' : 'h-[400vh] lg:h-[520vh]'}`}
    >
      <div className={`${reduce ? 'relative py-24' : 'sticky top-0 h-[100svh]'} overflow-hidden`}>
        <div className="auto-grid-lines pointer-events-none absolute inset-0 opacity-20" />
        {!lite && (
          <motion.div
            style={{ opacity: glow, willChange: 'opacity' }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,211,102,0.35),transparent_62%)] lg:left-[68%]"
          />
        )}

        <div className="relative mx-auto flex h-full max-w-7xl flex-col px-5 pb-4 pt-[72px] lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-8 lg:px-8 lg:pb-0 lg:pt-0">
          <div className="relative z-10 shrink-0 lg:min-h-[340px]">
            <StepCaptions steps={STEPS} step={step} segments={LAYER_COUNT} onBookDemo={onBookDemo} />
          </div>

          <div ref={stageRef} className="relative mt-3 flex min-h-0 flex-1 items-center justify-center lg:mt-0 lg:h-full">
            <div style={{ width: W * scale, height: H * scale }} className="relative shrink-0">
              <div style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: 'top left' }} className="absolute left-0 top-0">
                {lite ? (
                  <FlatStage p={p} />
                ) : (
                  <div style={{ perspective: 2200, width: W, height: H }}>
                    <motion.div
                      className="relative"
                      style={{ width: W, height: H, transformStyle: 'preserve-3d', rotateX, rotateZ, scale: stageScale, y: stageY }}
                    >
                      <motion.div
                        style={{ opacity: shadowOpacity, transform: 'translateZ(-60px)' }}
                        className="absolute inset-4 rounded-[56px] bg-black/40 blur-2xl"
                      />
                      <Layer p={p} index={0}>
                        <PhoneBody />
                      </Layer>
                      <Layer p={p} index={1}>
                        <Wallpaper />
                      </Layer>
                      <Layer p={p} index={2}>
                        <ChatHeader />
                      </Layer>
                      <Layer p={p} index={3}>
                        <InboundBubble />
                      </Layer>
                      <Layer p={p} index={4}>
                        <CarCardBubble />
                      </Layer>
                      <Layer p={p} index={5}>
                        <RoutingLayer />
                      </Layer>
                    </motion.div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {!reduce && <ScrollHint p={p} dark label={lite ? 'Swipe up to build it' : 'Scroll to build it'} />}
      </div>
    </section>
  );
}

/* ───────────── Phones: flat build — each layer drops into the phone ─────────────
   Only translate/opacity (GPU-composited), no 3D or animated shadows, so it stays smooth. */
function FlatStage({ p }: { p: MotionValue<number> }) {
  return (
    <div className="relative" style={{ width: W, height: H }}>
      <PhoneBody />
      <FlatLayer p={p} index={1}>
        <Wallpaper />
      </FlatLayer>
      <FlatLayer p={p} index={2}>
        <ChatHeader />
      </FlatLayer>
      <FlatLayer p={p} index={3}>
        <InboundBubble />
      </FlatLayer>
      <FlatLayer p={p} index={4}>
        <CarCardBubble />
      </FlatLayer>
      <FlatLayer p={p} index={5}>
        <RoutingLayer />
      </FlatLayer>
    </div>
  );
}

function FlatLayer({ p, index, children }: { p: MotionValue<number>; index: number; children: ReactNode }) {
  const start = LAND_START + (index - 1) * LAND_STEP;
  const end = start + LAND_STEP * 0.7;
  const opacity = useTransform(p, [start, start + LAND_STEP * 0.3], [0, 1]);
  const y = useTransform(p, [start, end], [-90, 0]);
  const scale = useTransform(p, [start, end], [1.06, 1]);
  return (
    <motion.div className="absolute inset-0" style={{ opacity, y, scale }}>
      {children}
    </motion.div>
  );
}

/* ───────────── Desktop: a single floating layer in 3D ───────────── */
function Layer({ p, index, children }: { p: MotionValue<number>; index: number; children: ReactNode }) {
  const landStart = LAND_START + (index - 1) * LAND_STEP;
  const landEnd = landStart + LAND_STEP;
  const appearAt = (index / (LAYER_COUNT + 1)) * INTRO_END;

  const z = useTransform(
    p,
    index === 0 ? [0, 1] : [0, landStart, landEnd],
    index === 0 ? [0, 0] : [index * SPREAD + 120, index * SPREAD, index * 2]
  );
  const opacity = useTransform(p, [appearAt, appearAt + 0.04], [0, 1]);
  const edge = useTransform(
    p,
    index === 0 ? [0, 1] : [landStart - 0.01, landStart + 0.02, landEnd - 0.02, landEnd],
    index === 0 ? [0, 0] : [0, 1, 1, 0]
  );
  const boxShadow = useTransform(
    edge,
    (e) => `0 0 0 ${1 + e}px rgba(37,211,102,${0.15 + e * 0.75}), 0 0 ${e * 40}px rgba(37,211,102,${e * 0.35})`
  );

  return (
    <motion.div className="absolute inset-0" style={{ z, opacity, transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}>
      {children}
      {index > 0 && <motion.div className="pointer-events-none absolute inset-[9px] rounded-[44px]" style={{ boxShadow }} />}
    </motion.div>
  );
}

/* ───────────── Layer contents ───────────── */
function PhoneBody() {
  return (
    <div
      className="absolute inset-0 rounded-[54px] p-[9px]"
      style={{
        background: 'linear-gradient(145deg,#5b6b66 0%,#1d2523 35%,#2c3533 65%,#0d1110 100%)',
        boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.22), inset 0 0 0 4px #0b0b0c, 0 40px 90px -20px rgba(0,0,0,0.6)',
      }}
    >
      <div className="h-full w-full rounded-[45px] bg-[#0b0f0e]" />
      <div className="absolute -left-[3px] top-[120px] h-8 w-[3px] rounded-l bg-[#3a4542]" />
      <div className="absolute -left-[3px] top-[170px] h-14 w-[3px] rounded-l bg-[#3a4542]" />
      <div className="absolute -right-[3px] top-[150px] h-20 w-[3px] rounded-r bg-[#3a4542]" />
    </div>
  );
}

function Wallpaper() {
  return <div className="auto-chat-bg absolute inset-[9px] overflow-hidden rounded-[44px]" />;
}

function ChatHeader() {
  return (
    <div className="absolute left-[9px] right-[9px] top-[9px] overflow-hidden rounded-t-[44px] bg-gradient-to-r from-[#075e54] to-[#128c7e] shadow-lg">
      <div className="flex items-center justify-between px-7 pt-3 text-[11px] font-semibold text-white">
        <span>2:04</span>
        <div className="h-[22px] w-[84px] rounded-full bg-black" />
        <span className="flex items-center gap-1">
          <span className="flex items-end gap-[2px]">
            {[4, 6, 8, 10].map((h) => (
              <span key={h} className="w-[3px] rounded-sm bg-white" style={{ height: h }} />
            ))}
          </span>
          <span className="ml-1 h-[10px] w-[20px] rounded-[3px] border border-white/70 p-[1px]">
            <span className="block h-full w-3/4 rounded-[1px] bg-white" />
          </span>
        </span>
      </div>
      <div className="flex items-center gap-2.5 px-4 pb-3 pt-3 text-white">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
          <Car className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 text-[13px] font-semibold">
            Honda City Dealers
            <BadgeCheck className="h-3.5 w-3.5 fill-[#25d366] text-[#075e54]" />
          </div>
          <div className="text-[10.5px] text-emerald-100">Online</div>
        </div>
        <Phone className="h-4 w-4 text-white/80" />
        <Video className="h-4 w-4 text-white/80" />
      </div>
    </div>
  );
}

function Bubble({
  side,
  top,
  children,
  time,
  width,
}: {
  side: 'in' | 'out';
  top: number;
  children: ReactNode;
  time: string;
  width?: number;
}) {
  const isOut = side === 'out';
  return (
    <div
      className={`absolute rounded-xl px-2.5 pb-1.5 pt-2 text-[12px] leading-snug text-[#111b21] shadow-md ${
        isOut ? 'right-[22px] rounded-tr-sm bg-[#dcf8c6]' : 'left-[22px] rounded-tl-sm bg-white'
      }`}
      style={{ top, width: width ?? 196 }}
    >
      {children}
      <div className="mt-0.5 text-right text-[9px] text-[#667781]">
        {time} {isOut && <span className="text-[#34b7f1]">✓✓</span>}
      </div>
    </div>
  );
}

function InboundBubble() {
  return (
    <Bubble side="in" top={126} time="2:04 AM">
      Hi, is the new Elevate available? What&apos;s the price?
    </Bubble>
  );
}

function CarCardBubble() {
  return (
    <div className="absolute right-[22px] top-[196px] w-[214px] rounded-xl rounded-tr-sm bg-[#dcf8c6] p-1.5 shadow-xl">
      <div className="overflow-hidden rounded-lg bg-white">
        <div className="relative">
          <CarArt className="block h-[92px] w-full" />
          <span className="absolute right-1.5 top-1.5 rounded-full bg-white/90 px-1.5 py-[1px] text-[8px] font-bold text-[#075e54]">NEW</span>
          <span className="absolute left-1.5 top-1.5 rounded-full bg-black/40 px-1.5 py-[1px] text-[8px] font-semibold text-white">✦ AI reply</span>
        </div>
        <div className="p-2.5">
          <div className="text-[8.5px] font-semibold uppercase tracking-wider text-gray-400">Honda Elevate</div>
          <div className="text-[12.5px] font-bold text-gray-800">CVT ZX Exclusive</div>
          <div className="mt-1 flex items-center gap-2.5 text-[9.5px] text-gray-500">
            <span className="flex items-center gap-1">
              <Gauge className="h-3 w-3 text-[#25d366]" /> 17.5 kmpl
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3 text-[#25d366]" /> 5 Seater
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between rounded-md bg-emerald-50 px-2 py-1">
            <span className="text-[9px] text-gray-500">Ex-Showroom</span>
            <span className="text-[12px] font-bold text-[#075e54]">₹ 14.90 L</span>
          </div>
        </div>
      </div>
      <div className="mt-1.5 grid grid-cols-2 gap-1.5">
        <div className="rounded-md bg-white py-1.5 text-center text-[10px] font-semibold text-[#128c7e]">Get Brochure</div>
        <div className="rounded-md bg-white py-1.5 text-center text-[10px] font-semibold text-[#128c7e]">Talk to Sales</div>
      </div>
      <div className="mt-1 pr-1 text-right text-[9px] text-[#667781]">
        2:04 AM <span className="text-[#34b7f1]">✓✓</span>
      </div>
    </div>
  );
}

function RoutingLayer() {
  return (
    <>
      <Bubble side="in" top={428} time="2:05 AM" width={128}>
        Talk to Sales
      </Bubble>
      <div className="absolute left-1/2 top-[478px] flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#075e54] px-2.5 py-1 text-[9.5px] font-semibold text-white shadow-lg">
        <Tag className="h-3 w-3 text-[#25d366]" /> Hot lead
        <span className="opacity-50">·</span>
        <UserCheck className="h-3 w-3 text-[#25d366]" /> Assigned to Rahul
      </div>
      <Bubble side="out" top={504} time="2:05 AM" width={170}>
        Rahul will reach out at 10 AM 🙌
      </Bubble>
      <div className="absolute bottom-[20px] left-[18px] right-[18px] flex items-center gap-1.5">
        <div className="flex h-8 flex-1 items-center gap-2 rounded-full bg-white px-3 text-[10.5px] text-gray-400 shadow-sm">
          Message
          <Paperclip className="ml-auto h-3.5 w-3.5" />
          <Camera className="h-3.5 w-3.5" />
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25d366]">
          <Mic className="h-3.5 w-3.5 text-white" />
        </div>
      </div>
    </>
  );
}
