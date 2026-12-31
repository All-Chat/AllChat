"use client";

import {
  Children,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** True on phones/tablets: scroll scenes fall back to simple stacked layouts. */
export function useLite() {
  const [lite, setLite] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px), (pointer: coarse)");
    const update = () => setLite(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return lite;
}

/** Fade + rise when scrolled into view. `first`: for the top of a page, visible before the scripts load. */
export function Reveal({
  children,
  delay = 0,
  y = 36,
  className,
  as = "div",
  first = false,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section";
  first?: boolean;
}) {
  const reduce = useReducedMotion();
  if (first) {
    const Tag = as;
    return <Tag className={`s-rise ${className ?? ""}`} style={{ animationDelay: `${delay}s` }}>{children}</Tag>;
  }
  const Comp = as === "li" ? motion.li : as === "section" ? motion.section : motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

/** Children appear one after another. */
export function Stagger({
  children,
  className,
  gap = 0.07,
  y = 26,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {Children.map(children, (child) => (
        <motion.div
          variants={{
            hidden: { opacity: 0, y },
            show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
          }}
          className="h-full"
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}

/** Headline whose lines slide up from a mask. Pass lines as an array. `first`: see Reveal. */
export function LineReveal({
  lines,
  className,
  delay = 0,
  first = false,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  first?: boolean;
}) {
  const reduce = useReducedMotion();
  if (first) {
    return (
      <span className={`block ${className ?? ""}`}>
        {lines.map((line, i) => (
          <span key={i} className="s-rise block pb-[0.1em]" style={{ animationDelay: `${delay + i * 0.09}s` }}>{line}</span>
        ))}
      </span>
    );
  }
  // The trigger sits on the visible wrapper: the lines start clipped by overflow-hidden,
  // and clipped elements never report as "in view", so they would stay hidden.
  return (
    <motion.span
      className={`block ${className ?? ""}`}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.1em]">
          <motion.span
            className="block"
            variants={{
              hidden: { y: "105%" },
              show: { y: 0, transition: { duration: 1, ease: EASE, delay: delay + i * 0.09 } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Apple-style paragraph: each word lights up as you scroll past. */
export function WordReveal({
  text,
  className,
  dim = 0.15,
}: {
  text: string;
  className?: string;
  dim?: number;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} dim={dim}>
          {w}
        </Word>
      ))}
    </p>
  );
}
function Word({ children, p, range, dim }: { children: string; p: MotionValue<number>; range: [number, number]; dim: number }) {
  const opacity = useTransform(p, range, [dim, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}

/** Number that counts up once visible. */
export function Counter({ to, suffix = "", prefix = "", decimals = 0 }: { to: number; suffix?: string; prefix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease: EASE, onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {v.toLocaleString("en-IN", { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/** Card with a mouse-following glow and an optional 3D tilt. */
export function SpotCard({
  children,
  className = "",
  tilt = false,
  dark = false,
  style,
}: {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  dark?: boolean;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (tilt) {
      ry.set(((x / r.width) - 0.5) * 8);
      rx.set(-((y / r.height) - 0.5) * 8);
    }
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ ...style, rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`s-spot ${dark ? "s-spot-dark" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}

/** Element that leans toward the cursor. */
export function Magnetic({ children, strength = 0.3, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 15 });
  const y = useSpring(0, { stiffness: 220, damping: 15 });
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className ?? ""}`}
      style={{ x, y }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Moves children vertically at a different speed than the page. */
export function Parallax({ children, speed = 0.2, className }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const lite = useLite();
  const k = lite ? 0 : speed; // no drift on phones/tablets
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${k * 100}px`, `${-k * 100}px`]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/** Pill label above headings. */
export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div
      className={`mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide ${
        dark ? "border border-white/15 bg-white/10 text-emerald-100" : "border border-[#d6f3df] bg-white text-[#075e54] shadow-sm"
      }`}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="s-ping absolute inline-flex h-full w-full rounded-full bg-[#25d366] opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#25d366]" />
      </span>
      {children}
    </div>
  );
}

/** Section heading block. */
export function SectionHead({
  eyebrow,
  title,
  sub,
  dark = false,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  dark?: boolean;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2 className={`s-display text-3xl sm:text-4xl lg:text-[44px] ${dark ? "text-white" : "text-[#06231a]"}`}>{title}</h2>
      {sub && <p className={`mt-5 text-[17px] leading-relaxed sm:text-lg ${dark ? "text-white/60" : "text-[#4b6358]"}`}>{sub}</p>}
    </Reveal>
  );
}

/** Infinite horizontal ticker. */
export function Marquee({ children, reverse = false, duration = 40, className = "" }: { children: ReactNode; reverse?: boolean; duration?: number; className?: string }) {
  return (
    <div className={`s-marquee-wrap overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}>
      <div className={`s-marquee flex w-max gap-4 ${reverse ? "s-marquee-rev" : ""}`} style={{ ["--s-marquee-dur" as string]: `${duration}s` }}>
        {children}
        {children}
      </div>
    </div>
  );
}

/**
 * Pinned section that scrolls a row of cards sideways while the page scrolls down
 * (desktop). On phones it becomes a swipeable row.
 */
export function HorizontalScroll({ children, header, dark = false }: { children: ReactNode; header?: ReactNode; dark?: boolean }) {
  const lite = useLite();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);

  useEffect(() => {
    const measure = () => {
      const t = trackRef.current;
      if (!t) return;
      setDist(Math.max(0, t.scrollWidth - window.innerWidth + 48));
    };
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  if (lite) {
    return (
      <section className={`py-20 ${dark ? "s-dark" : ""}`}>
        {header && <div className="mx-auto mb-10 max-w-7xl px-5">{header}</div>}
        <div className="s-noscrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4">{children}</div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} style={{ height: `calc(100vh + ${dist}px)` }} className={`relative ${dark ? "s-dark" : ""}`}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        {header && <div className="mx-auto mb-12 w-full max-w-7xl px-8">{header}</div>}
        <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-6 pl-8 pr-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {children}
        </motion.div>
        <div className="mx-auto mt-10 h-[3px] w-56 overflow-hidden rounded-full bg-black/10">
          <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-gradient-to-r from-[#25d366] to-[#128c7e]" />
        </div>
      </div>
    </section>
  );
}

/**
 * Apple-style "sticky story": the visual stays pinned while text chapters scroll by.
 * `visual(active)` renders the pinned visual for the active chapter index.
 */
export function StickyStory({
  chapters,
  visual,
  dark = false,
}: {
  chapters: { eyebrow: string; title: ReactNode; body: ReactNode; points?: string[] }[];
  visual: (active: number) => ReactNode;
  dark?: boolean;
}) {
  const [active, setActive] = useState(0);
  const lite = useLite();
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.idx));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
      <div className="order-2 min-w-0 lg:order-1">
        {chapters.map((c, i) => (
          <div
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-idx={i}
            className="flex flex-col justify-center py-12 lg:min-h-[85vh] lg:py-10"
          >
            <motion.div
              animate={lite ? { opacity: 1, x: 0 } : { opacity: active === i ? 1 : 0.28, x: active === i ? 0 : -6 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <div className={`mb-4 text-sm font-bold uppercase tracking-[0.18em] ${dark ? "text-[#25d366]" : "text-[#128c7e]"}`}>
                {String(i + 1).padStart(2, "0")} · {c.eyebrow}
              </div>
              <h3 className={`s-display text-2xl sm:text-3xl lg:text-[38px] ${dark ? "text-white" : "text-[#06231a]"}`}>{c.title}</h3>
              <div className={`mt-5 max-w-lg text-[17px] leading-relaxed ${dark ? "text-white/60" : "text-[#4b6358]"}`}>{c.body}</div>
              {c.points && (
                <ul className="mt-6 grid max-w-lg gap-2.5 sm:grid-cols-2">
                  {c.points.map((p) => (
                    <li key={p} className={`flex items-center gap-2 text-[15px] font-medium ${dark ? "text-white/80" : "text-[#0b3b31]"}`}>
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#25d366]/15 text-[11px] text-[#128c7e]">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
              )}
              {/* Visual inline on phones */}
              <Fit className="mt-8 lg:hidden">{visual(i)}</Fit>
            </motion.div>
          </div>
        ))}
      </div>
      <div className="order-1 hidden min-w-0 lg:order-2 lg:block">
        <div className="sticky top-0 flex h-screen items-center justify-center">
          <div className="relative w-full">
            {chapters.map((_, i) => (
              <motion.div
                key={i}
                className="absolute inset-0 flex items-center justify-center"
                initial={false}
                animate={{
                  opacity: active === i ? 1 : 0,
                  scale: active === i ? 1 : 0.94,
                  y: active === i ? 0 : active > i ? -30 : 30,
                  filter: active === i ? "blur(0px)" : "blur(6px)",
                }}
                transition={{ duration: 0.7, ease: EASE }}
                style={{ pointerEvents: active === i ? "auto" : "none" }}
              >
                {visual(i)}
              </motion.div>
            ))}
            <div className="invisible">{visual(0)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Shows a fixed-size mock-up at its natural size when it fits, and scales it
 * down proportionally (keeping the layout height right) on narrow screens.
 * `size` ([width, height] of the mock-up) keeps its space free until the scripts load; needed at the top of a page.
 */
export function Fit({ children, className = "", size }: { children: ReactNode; className?: string; size?: [number, number] }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const update = () => {
      const natural = Math.max(i.offsetWidth, i.scrollWidth);
      if (!natural) return;
      const s = Math.min(1, o.clientWidth / natural);
      setScale(s);
      setHeight(i.offsetHeight * s);
    };
    // The observer also reports the first size, and waits while the part is not drawn yet (.s-later)
    const ro = new ResizeObserver(update);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={outer} className={`relative w-full min-w-0 ${className}`} style={height === undefined && size ? { aspectRatio: size.join("/"), maxHeight: size[1] } : { height }}>
      <div
        ref={inner}
        className="absolute left-1/2 top-0 w-max"
        style={{ transform: `translateX(-50%) scale(${scale})`, transformOrigin: "top center" }}
      >
        {children}
      </div>
    </div>
  );
}

/** Scroll-linked progress for a section, for building custom scenes. */
export function useSectionProgress(offset: ["start start", "end end"] | ["start end", "end start"] = ["start start", "end end"]) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return { ref, progress: scrollYProgress };
}

/** Motion value helper re-export for pages. */
export { useMotionValue, useTransform, useScroll, useSpring, motion };
