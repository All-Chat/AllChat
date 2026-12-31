"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Plus } from "lucide-react";
import { EASE, Eyebrow, LineReveal, Magnetic, Reveal } from "./motion";

export const DASHBOARD_URL = "https://app.allchat.in/";
export const GMB_URL = "https://gmb.allchat.in/";
export const GMB_SIGNUP_URL = `${GMB_URL}signup`;

export const WA_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d={WA_PATH} />
    </svg>
  );
}

/** iPhone-like frame with a WhatsApp chat header. */
export function PhoneFrame({
  children,
  title = "AllChat Business",
  subtitle = "online",
  className = "",
}: {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={`relative w-[290px] rounded-[46px] bg-[#0b1512] p-[10px] shadow-[0_50px_100px_-30px_rgba(7,94,84,0.55),inset_0_0_0_2px_#26332f] ${className}`}>
      <div className="absolute left-1/2 top-[18px] z-20 h-[22px] w-[90px] -translate-x-1/2 rounded-full bg-black" />
      <div className="relative h-[580px] overflow-hidden rounded-[37px] bg-white">
        <div className="flex items-center gap-2.5 bg-[#075e54] px-4 pb-3 pt-11 text-white">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#25d366] to-[#128c7e] text-xs font-bold">A</div>
          <div className="leading-tight">
            <div className="text-[13px] font-semibold">{title}</div>
            <div className="text-[10.5px] text-white/70">{subtitle}</div>
          </div>
        </div>
        <div className="s-chat-bg flex h-[calc(100%-68px)] flex-col gap-2 overflow-hidden p-3">{children}</div>
      </div>
    </div>
  );
}

export function Bubble({
  children,
  me = false,
  time = "10:24",
  delay = 0,
}: {
  children: ReactNode;
  me?: boolean;
  time?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.5, ease: EASE, delay }}
      className={`max-w-[85%] rounded-xl px-2.5 py-1.5 text-[12px] leading-snug text-[#111b21] shadow-sm ${
        me ? "self-end rounded-tr-sm bg-[#d9fdd3]" : "self-start rounded-tl-sm bg-white"
      }`}
    >
      {children}
      <div className="mt-0.5 text-right text-[9px] text-black/40">
        {time} {me && <span className="text-[#53bdeb]">✓✓</span>}
      </div>
    </motion.div>
  );
}

export function QuickReplies({ items }: { items: string[] }) {
  return (
    <div className="flex flex-col gap-1 self-start">
      {items.map((t) => (
        <div key={t} className="w-[200px] rounded-lg bg-white py-1.5 text-center text-[11.5px] font-medium text-[#008069] shadow-sm">
          {t}
        </div>
      ))}
    </div>
  );
}

/** Browser-window frame for dashboard mock-ups. */
/** The logo of AllChat GMB, the same as in its dashboard */
export function GmbIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <path fill="#1a73f0" d="M4 13h24v14a2.500 2.500 0 0 1-2.500 2.500h-19A2.500 2.500 0 0 1 4 27z" />
      <path fill="#1a73f0" d="M6.500 2.500H16V13a3.500 3.500 0 0 1-7 0 3.500 3.500 0 0 1-7 0v-1.500L4.200 4.300A2.500 2.500 0 0 1 6.500 2.500zM25.500 2.500H16V13a3.500 3.500 0 0 0 7 0 3.500 3.500 0 0 0 7 0v-1.500l-2.200-7.200a2.500 2.500 0 0 0-2.300-1.800z" />
      <path fill="#fff" fillOpacity=".38" d="M6.500 2.500h4L9 13a3.500 3.500 0 0 1-7 0v-1.500L4.200 4.300A2.500 2.500 0 0 1 6.500 2.500zM16 2.500h5.500L23 13a3.500 3.500 0 0 1-7 0z" />
      <path fill="#000" fillOpacity=".22" d="M10.500 2.500H16V13a3.500 3.500 0 0 1-7 0zM21.500 2.500h4a2.500 2.500 0 0 1 2.300 1.800l2.200 7.200V13a3.500 3.500 0 0 1-7 0z" />
      <path fill="#fff" d="m22 18.200 1.250 2.550 2.800.4-2.030 1.980.48 2.790L22 24.600l-2.500 1.320.48-2.790-2.030-1.980 2.800-.4z" />
    </svg>
  );
}

export function WindowFrame({ children, url = "app.allchat.in", className = "" }: { children: ReactNode; url?: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_40px_90px_-30px_rgba(7,94,84,0.45)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-black/5 bg-[#f6f8f7] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <div className="ml-3 flex-1 rounded-md bg-white px-3 py-1 text-[11px] text-black/40">{url}</div>
      </div>
      {children}
    </div>
  );
}

export function FAQList({ items, dark = false }: { items: { q: string; a: ReactNode }[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-black/[0.07] border-y border-black/[0.07]">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className="group flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className={`text-lg font-semibold transition-colors sm:text-xl ${dark ? "text-white" : isOpen ? "text-[#075e54]" : "text-[#06231a] group-hover:text-[#128c7e]"}`}>
                  {f.q}
                </span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                    isOpen ? "rotate-45 border-[#25d366] bg-[#25d366] text-white" : "border-black/10 text-[#075e54] group-hover:border-[#25d366]"
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            {/* A closed answer stays in the page, so Google can read it */}
            <motion.div
              inert={!isOpen}
              initial={false}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="max-w-3xl pb-7 text-[16px] leading-relaxed text-[#4b6358]">{f.a}</div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

/** Standard top-of-page hero for inner pages. */
export function PageHero({
  eyebrow,
  lines,
  sub,
  children,
}: {
  eyebrow: string;
  lines: ReactNode[];
  sub?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="s-mesh relative overflow-hidden pb-20 pt-36 sm:pt-44">
      <div className="s-grid s-mask-fade pointer-events-none absolute inset-0" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-[#25d366]/20 blur-[110px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-40 h-[380px] w-[380px] rounded-full bg-[#128c7e]/20 blur-[110px]"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto max-w-5xl px-5 text-center">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <h1 className="s-display text-[32px] leading-[1.15] text-[#06231a] min-[400px]:text-[36px] sm:text-5xl lg:text-[58px]">
          <LineReveal lines={lines} />
        </h1>
        {sub && (
          <Reveal delay={0.25}>
            <p className="mx-auto mt-7 max-w-2xl text-[17px] leading-relaxed text-[#4b6358] sm:text-xl">{sub}</p>
          </Reveal>
        )}
        {children && <Reveal delay={0.35}>{children}</Reveal>}
      </div>
    </section>
  );
}

export function CTAButtons({ dark = false, primary = "Start free", secondary = "Book a demo" }: { dark?: boolean; primary?: string; secondary?: string }) {
  return (
    <div className="mx-auto mt-10 flex max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center">
      <Magnetic className="w-full sm:w-auto">
        <Link href="/contact" className={`s-btn ${dark ? "s-btn-white" : "s-btn-primary"} group w-full sm:w-auto`}>
          {primary} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </Magnetic>
      <Magnetic className="w-full sm:w-auto">
        <Link href="/contact" className={`s-btn ${dark ? "s-btn-outline-white" : "s-btn-ghost"} w-full sm:w-auto`}>
          {secondary}
        </Link>
      </Magnetic>
    </div>
  );
}

/** Dark rounded call-to-action band used at the bottom of pages. */
export function CTABand({ title, sub }: { title: ReactNode[]; sub?: string }) {
  return (
    <section className="px-4 py-16 sm:py-24 sm:px-6">
      <Reveal>
        <div className="s-dark s-shine-border relative mx-auto max-w-6xl overflow-hidden rounded-[40px] px-6 py-20 text-center sm:px-12 sm:py-28">
          <div className="s-grid-dark s-mask-fade pointer-events-none absolute inset-0" />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-full h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#25d366]/30 blur-[120px]"
            animate={{ opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          <div className="relative">
            <h2 className="s-display text-3xl text-white sm:text-5xl">
              <LineReveal lines={title} />
            </h2>
            {sub && <p className="mx-auto mt-6 max-w-xl text-lg text-white/60">{sub}</p>}
            <CTAButtons dark />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function ChevronHint() {
  return (
    <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }} className="text-[#128c7e]">
      <ChevronDown className="h-6 w-6" />
    </motion.div>
  );
}
