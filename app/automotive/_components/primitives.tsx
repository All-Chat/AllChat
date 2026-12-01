'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  animate,
  type MotionValue,
} from 'framer-motion';
import { WHATSAPP_PATH } from './data';

export const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * True on phones/tablets (narrow or touch-first screens). Scroll scenes use it to
 * follow the finger directly (no spring lag) and skip GPU-heavy effects.
 */
export function useLite() {
  const [lite, setLite] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px), (pointer: coarse)');
    const update = () => setLite(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return lite;
}

/**
 * Raw scroll progress for phones, passed through a plain JS transform.
 * Feeding useScroll({ target }) output straight into opacity lets framer-motion hand the
 * animation to the browser's ScrollTimeline, which measures the whole page instead of the
 * target section, so layers stayed nearly invisible. The JS hop keeps the section offsets.
 */
export function useDirectProgress(progress: MotionValue<number>) {
  return useTransform(progress, (v) => v);
}

/**
 * Scale that makes a w×h design fit inside the measured box `ref` (never above 1).
 * Measuring the real box (instead of guessing from the window size) keeps the whole
 * mock-up on screen on every phone, whatever the caption above it takes up.
 */
export function useFitBox(ref: React.RefObject<HTMLElement | null>, w: number, h: number) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width === 0 || height === 0) return;
      setScale(Math.max(0.3, Math.min(1, width / w, height / h)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, w, h]);
  return scale;
}

/** "Keep scrolling" cue shown at the start of a sticky scroll scene; fades out once the user starts. */
export function ScrollHint({ p, dark = false, label = 'Scroll to build it' }: { p: MotionValue<number>; dark?: boolean; label?: string }) {
  const opacity = useTransform(p, [0, 0.04, 0.07], [1, 1, 0]);
  const y = useTransform(p, [0, 0.07], [0, 20]);
  return (
    <motion.div
      style={{ opacity, y }}
      className="pointer-events-none absolute inset-x-0 bottom-5 z-30 flex justify-center md:bottom-6"
      aria-hidden
    >
      <div
        className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-[13px] font-semibold shadow-xl backdrop-blur ${
          dark ? 'border border-white/20 bg-white/10 text-white' : 'border border-[#d6f3df] bg-white/90 text-[#075e54]'
        }`}
      >
        <span className={`relative flex h-7 w-[18px] justify-center rounded-full border-2 ${dark ? 'border-white/70' : 'border-[#128c7e]'}`}>
          <span className={`auto-hint-dot mt-1 h-1.5 w-1 rounded-full ${dark ? 'bg-white' : 'bg-[#128c7e]'}`} />
        </span>
        {label}
        <span className="auto-hint-arrow">↓</span>
      </div>
    </motion.div>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d={WHATSAPP_PATH} />
    </svg>
  );
}

/** Fade + rise when the element scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Apple-style paragraph where each word lights up as you scroll through it. */
export function WordReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {word}
        </Word>
      ))}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">
      {children}
    </motion.span>
  );
}

/** Counts up to `to` once visible. */
export function Counter({
  to,
  suffix = '',
  prefix = '',
  decimals = 0,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 2,
      ease: EASE,
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value.toLocaleString('en-IN', { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/** Stylised SUV side profile used inside the chat car card. */
export function CarArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 140" className={className} aria-hidden>
      <defs>
        <linearGradient id="car-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0e7a6c" />
          <stop offset="1" stopColor="#043d35" />
        </linearGradient>
        <linearGradient id="car-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5f5f7" />
          <stop offset="1" stopColor="#b8c2bf" />
        </linearGradient>
        <radialGradient id="car-glow" cx="0.5" cy="1" r="0.7">
          <stop offset="0" stopColor="#25D366" stopOpacity="0.55" />
          <stop offset="1" stopColor="#25D366" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="140" fill="url(#car-sky)" />
      <ellipse cx="160" cy="128" rx="150" ry="40" fill="url(#car-glow)" />
      <ellipse cx="160" cy="116" rx="122" ry="6" fill="#000" opacity="0.45" />
      <path
        d="M42 100 C42 88 50 82 62 80 L92 76 L122 52 C128 47 136 45 146 45 L214 45 C224 45 232 49 238 56 L256 76 L272 79 C283 81 288 88 288 98 L288 104 C288 107 286 109 283 109 L48 109 C44 109 42 106 42 103 Z"
        fill="url(#car-body)"
      />
      <path d="M128 56 C131 52 136 51 142 51 L176 51 L176 76 L104 76 Z" fill="#0b2a24" opacity="0.88" />
      <path d="M182 51 L212 51 C219 51 224 54 228 59 L240 76 L182 76 Z" fill="#0b2a24" opacity="0.88" />
      <rect x="44" y="92" width="244" height="3" fill="#25D366" opacity="0.9" />
      <rect x="270" y="84" width="16" height="5" rx="2.5" fill="#fff" />
      <rect x="44" y="86" width="10" height="5" rx="2.5" fill="#ff5a4e" />
      {[88, 236].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="108" r="17" fill="#111" />
          <circle cx={cx} cy="108" r="9" fill="#c9d1ce" />
          <circle cx={cx} cy="108" r="3" fill="#111" />
        </g>
      ))}
    </svg>
  );
}

/** Pill label shown above section headings (original AllChat style). */
export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div
      className={`mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
        dark
          ? 'border border-white/20 bg-white/10 text-emerald-100'
          : 'border border-[#d6f3df] bg-white text-[#075e54] shadow-sm'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-[#25d366]' : 'bg-[#25d366]'}`} />
      {children}
    </div>
  );
}

export const H2 =
  'auto-display text-[34px] leading-[1.05] sm:text-5xl lg:text-[60px]';
