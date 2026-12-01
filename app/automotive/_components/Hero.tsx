'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowDown,
  Check,
  Bot,
  CalendarCheck,
  Car,
  FileText,
  GraduationCap,
  HeartPulse,
  Headset,
  Home,
  MoreVertical,
  Paperclip,
  Search,
  Send,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { EASE, useDirectProgress, useLite } from './primitives';

const industries = [
  { icon: Car, label: 'Automobile' },
  { icon: ShoppingBag, label: 'Retail' },
  { icon: GraduationCap, label: 'Education' },
  { icon: Home, label: 'Real Estate' },
  { icon: HeartPulse, label: 'Healthcare' },
  { icon: Headset, label: 'Services' },
];

const inbox = [
  { n: 'Priya Sharma', m: 'Is the Elevate available in white?', t: '10:32', active: true },
  { n: 'Amit Verma', m: 'Service reminder received 👍', t: '10:15' },
  { n: 'Sneha R.', m: 'Can I get the on-road price?', t: '09:48' },
  { n: 'Karan Mehta', m: 'Please share the brochure', t: '09:20' },
  { n: 'Neha Gupta', m: 'Exchange value for my old car?', t: '08:57' },
];

const chat = [
  { s: 'in', t: 'Hi, is the Elevate available in white?' },
  { s: 'out', t: 'Hello Priya! 👋 Yes, it is. Here is the brochure with all variants.' },
  { s: 'pdf', t: 'Elevate_Brochure.pdf' },
  { s: 'in', t: 'Great. What is the on-road price?' },
  { s: 'out', t: 'Sharing it now. Rahul from our sales team will call you shortly. 🚗' },
];

export default function Hero({ onBookDemo }: { onBookDemo: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 150, damping: 30, restDelta: 0.001 });
  const lite = useLite();
  const direct = useDirectProgress(scrollYProgress);
  const p = lite ? direct : smooth;

  const rotateX = useTransform(p, [0, 0.45], [26, 0]);
  const scale = useTransform(p, [0, 0.45], [0.86, 1]);
  const deviceY = useTransform(p, [0, 0.45], [0, -40]);
  const chipLeftY = useTransform(p, [0, 0.6], [0, -140]);
  const chipRightY = useTransform(p, [0, 0.6], [0, -220]);

  const fadeUp = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 30, filter: 'blur(8px)' },
          animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
          transition: { duration: 1.1, ease: EASE, delay },
        };

  return (
    <section ref={ref} className="auto-mesh relative overflow-hidden pb-24 pt-28 md:pt-36">
      <div className="auto-grid-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="auto-float-slow pointer-events-none absolute -left-24 -top-20 h-80 w-80 rounded-full bg-emerald-300/30 blur-3xl" />
      <div className="auto-float pointer-events-none absolute -right-24 top-40 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-5 text-center">
        <motion.div
          {...fadeUp(0)}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#075e54] shadow-sm"
        >
          <span className="auto-pulse h-2 w-2 rounded-full bg-[#25d366]" />
          Official Meta Tech Provider · For automobile dealers
        </motion.div>

        <h1 className="auto-display mx-auto max-w-5xl text-[34px] leading-[1.06] sm:text-6xl lg:text-[72px]">
          <motion.span {...fadeUp(0.1)} className="block text-balance">
            Turn Your Dealership Data &amp; Meta Leads
          </motion.span>
          <motion.span {...fadeUp(0.22)} className="auto-gradient-text block pb-2">
            Into More Conversations.
          </motion.span>
        </h1>

        <motion.p {...fadeUp(0.36)} className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-[#4b6358] sm:text-xl">
          One platform to engage existing customers, instantly connect with new buyers, and automate your
          dealership&apos;s WhatsApp marketing.
        </motion.p>

        <motion.div {...fadeUp(0.46)} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <button onClick={onBookDemo} className="auto-btn-primary inline-flex w-full items-center justify-center gap-2 sm:w-auto">
            <CalendarCheck className="h-4 w-4" />
            Book Free Demo
          </button>
          <a href="#anatomy" className="auto-btn-ghost inline-flex w-full items-center justify-center gap-2 sm:w-auto">
            See how it works
            <ArrowDown className="h-4 w-4" />
          </a>
        </motion.div>

        <motion.ul
          {...fadeUp(0.56)}
          className="mx-auto mt-8 grid max-w-3xl gap-2.5 text-left text-[14.5px] sm:grid-cols-2 sm:gap-x-8 lg:flex lg:flex-wrap lg:justify-center lg:gap-x-6"
        >
          {['AI replies to leads 24×7', 'Team inbox & chat transfer', 'Bulk campaigns, live reports', 'Leads synced to Google Sheets'].map((t) => (
            <li key={t} className="flex items-center gap-2 font-medium text-[#06231a]">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#25d366]">
                <Check className="h-3 w-3 text-white" strokeWidth={3} />
              </span>
              {t}
            </li>
          ))}
        </motion.ul>

        <motion.a
          {...fadeUp(0.66)}
          href="#testimonials"
          className="mt-8 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-emerald-100 bg-white/80 px-4 py-2 text-[13px] text-[#4b6358] shadow-sm backdrop-blur transition hover:border-[#25d366]/50"
        >
          <span className="flex -space-x-2">
            {['B', 'T', 'J', 'R'].map((l, i) => (
              <span
                key={l}
                className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold text-white"
                style={{ background: ['#25d366', '#128c7e', '#075e54', '#0e7a6c'][i] }}
              >
                {l}
              </span>
            ))}
          </span>
          <span className="flex items-center gap-0.5 text-[#ffb400]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
          </span>
          <span>
            Loved by dealers like <b className="text-[#06231a]">Berkeley Motors</b> &amp;{' '}
            <b className="text-[#06231a]">Jawa Ambala</b>
          </span>
        </motion.a>
      </div>

      {/* ── Device ── */}
      <div className="relative mx-auto mt-16 max-w-6xl px-4 sm:px-8" style={{ perspective: 1600 }}>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 120 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.55 }}
        >
          <motion.div style={reduce ? undefined : { rotateX, scale, y: deviceY, transformOrigin: 'center top' }} className="relative">
            {/* floating chips */}
            <motion.div
              style={reduce ? undefined : { y: chipLeftY }}
              className="absolute -left-2 top-16 z-20 hidden w-56 rounded-2xl border border-emerald-100 bg-white p-3.5 shadow-xl md:block lg:-left-10"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100">
                  <Send className="h-4 w-4 text-[#128c7e]" />
                </div>
                <div>
                  <div className="text-[11px] text-[#4b6358]">Campaign sent</div>
                  <div className="text-sm font-bold">5,000 contacts</div>
                </div>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-emerald-100">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#25d366] to-[#128c7e]"
                  initial={{ width: '0%' }}
                  animate={{ width: '78%' }}
                  transition={{ duration: 2.2, ease: EASE, delay: 1.4 }}
                />
              </div>
            </motion.div>
            <motion.div
              style={reduce ? undefined : { y: chipRightY }}
              className="absolute -right-2 bottom-24 z-20 hidden rounded-2xl border border-emerald-100 bg-white p-3.5 shadow-xl md:block lg:-right-10"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#25d366] to-[#075e54]">
                  <Bot className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="text-[11px] text-[#4b6358]">AI replies</div>
                  <div className="text-sm font-bold">24×7 active</div>
                </div>
              </div>
            </motion.div>

            <div className="overflow-hidden rounded-[22px] border border-emerald-100 bg-white shadow-[0_60px_140px_-40px_rgba(7,94,84,0.45)] sm:rounded-[28px]">
              {/* window chrome */}
              <div className="flex items-center gap-2 border-b border-emerald-50 bg-[#f8fefb] px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <div className="mx-auto flex items-center gap-1.5 rounded-md bg-emerald-50 px-3 py-1 text-[11px] text-[#4b6358]">
                  <Search className="h-3 w-3" /> AllChat · Team Inbox
                </div>
              </div>
              <div className="grid h-[380px] grid-cols-[1fr] sm:h-[470px] sm:grid-cols-[260px_1fr]">
                {/* inbox list */}
                <div className="hidden border-r border-emerald-50 bg-[#f0fdf6] sm:block">
                  <div className="flex items-center justify-between px-4 py-3.5">
                    <span className="text-sm font-bold text-[#075e54]">Inbox</span>
                    <span className="rounded-full bg-[#25d366]/15 px-2 py-0.5 text-[10px] font-semibold text-[#128c7e]">5 new</span>
                  </div>
                  {inbox.map((c, i) => (
                    <motion.div
                      key={c.n}
                      initial={reduce ? false : { opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.7, ease: EASE, delay: 1 + i * 0.08 }}
                      className={`flex items-center gap-2.5 px-3 py-2.5 ${c.active ? 'border-l-2 border-[#25d366] bg-white' : 'border-l-2 border-transparent'}`}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-[#075e54]">
                        {c.n[0]}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="truncate text-[12.5px] font-semibold">{c.n}</span>
                          <span className="text-[10px] text-[#4b6358]">{c.t}</span>
                        </div>
                        <div className="truncate text-[11px] text-[#4b6358]">{c.m}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                {/* conversation */}
                <div className="flex min-w-0 flex-col">
                  <div className="flex items-center justify-between bg-gradient-to-r from-[#075e54] to-[#128c7e] px-5 py-3 text-white">
                    <div>
                      <div className="text-sm font-semibold">Priya Sharma</div>
                      <div className="flex items-center gap-1 text-[11px] text-emerald-100">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Online · Assigned to Rahul (Sales)
                      </div>
                    </div>
                    <MoreVertical className="h-4 w-4 text-white/80" />
                  </div>
                  <div className="auto-chat-bg flex flex-1 flex-col gap-2.5 overflow-hidden p-4 sm:p-5">
                    {chat.map((m, i) => (
                      <motion.div
                        key={i}
                        initial={reduce ? false : { opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.6, ease: EASE, delay: 1.3 + i * 0.32 }}
                        className={
                          m.s === 'pdf'
                            ? 'flex items-center gap-2 self-end rounded-xl rounded-tr-sm bg-[#dcf8c6] px-3 py-2 text-[12px] shadow-sm'
                            : `max-w-[80%] rounded-xl px-3 py-2 text-[12.5px] leading-snug shadow-sm sm:text-[13px] ${
                                m.s === 'in' ? 'self-start rounded-tl-sm bg-white' : 'self-end rounded-tr-sm bg-[#dcf8c6]'
                              }`
                        }
                      >
                        {m.s === 'pdf' ? (
                          <>
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ff3b30]/10">
                              <FileText className="h-4 w-4 text-[#ff3b30]" />
                            </span>
                            <span>
                              <span className="block font-semibold">{m.t}</span>
                              <span className="block text-[10px] text-[#4b6358]">PDF · 2.4 MB</span>
                            </span>
                          </>
                        ) : (
                          m.t
                        )}
                      </motion.div>
                    ))}
                  </div>
                  <div className="border-t border-emerald-50 bg-white p-3">
                    <div className="flex items-center gap-2 rounded-full bg-gray-50 px-4 py-2">
                      <span className="text-xs text-gray-400">Type a message…</span>
                      <Paperclip className="ml-auto h-4 w-4 text-gray-400" />
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25d366]">
                        <Send className="h-3.5 w-3.5 text-white" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* industries marquee */}
      <div className="relative mx-auto mt-20 max-w-5xl px-5">
        <div className="mb-5 text-center text-[11px] uppercase tracking-[0.3em] text-[#4b6358]">Trusted across industries</div>
        <div
          className="overflow-hidden"
          style={{
            maskImage: 'linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent)',
            WebkitMaskImage: 'linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent)',
          }}
        >
          <div className="auto-marquee flex w-max gap-14">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-14" aria-hidden={dup === 1}>
                {industries.map(({ icon: Icon, label }) => (
                  <span key={label} className="flex items-center gap-2 text-sm font-semibold text-[#4b6358]">
                    <Icon className="h-4 w-4" /> {label}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
