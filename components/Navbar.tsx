"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Docs", href: "/docs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 20);
    setHidden(y > 400 && y > prev && !open);
  });

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="px-3 pt-3 sm:px-4 sm:pt-4"
      >
        <motion.nav
          animate={{ maxWidth: scrolled ? 1040 : 1280 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`relative mx-auto flex items-center justify-between rounded-full border px-3 py-2 pl-5 transition-[background,box-shadow,border-color] duration-500 ${
            scrolled
              ? "border-white/70 bg-white/75 shadow-[0_10px_40px_-12px_rgba(7,94,84,0.25)] backdrop-blur-2xl backdrop-saturate-150"
              : "border-transparent bg-white/40 backdrop-blur-md"
          }`}
        >
          <Link href="/" className="group flex items-center" aria-label="AllChat home">
            <Image src="/logo.svg" alt="AllChat" width={140} height={40} priority className="h-8 w-auto transition-transform duration-500 group-hover:scale-105 md:h-9" />
          </Link>

          <div className="hidden items-center lg:flex" onMouseLeave={() => setHover(null)}>
            {links.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onMouseEnter={() => setHover(l.href)}
                  className={`relative px-4 py-2 text-[14px] font-medium transition-colors ${active ? "text-[#075e54]" : "text-[#4b6358] hover:text-[#06231a]"}`}
                >
                  {hover === l.href && (
                    <motion.span layoutId="nav-hover" className="absolute inset-0 rounded-full bg-[#06231a]/[0.05]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  {active && (
                    <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#25d366] to-[#128c7e]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{l.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="https://app.allchat.in/"
              className="group hidden items-center gap-1.5 rounded-full bg-[#06231a] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#075e54] hover:shadow-[0_12px_30px_-10px_rgba(7,94,84,0.7)] sm:inline-flex"
            >
              Open Dashboard
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              className="relative flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full transition hover:bg-black/5 lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <span className={`block h-[1.5px] w-5 rounded-full bg-[#06231a] transition-all duration-300 ${open ? "translate-y-[3.25px] rotate-45" : ""}`} />
              <span className={`block h-[1.5px] w-5 rounded-full bg-[#06231a] transition-all duration-300 ${open ? "-translate-y-[3.25px] -rotate-45" : ""}`} />
            </button>
          </div>

          <motion.div
            style={{ scaleX: progress }}
            className="absolute inset-x-6 -bottom-px h-[2px] origin-left rounded-full bg-gradient-to-r from-[#25d366] to-[#128c7e] opacity-80"
          />
        </motion.nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-3xl border border-white bg-white/95 p-3 shadow-[0_20px_50px_-15px_rgba(7,94,84,0.3)] backdrop-blur-2xl lg:hidden"
            >
              {links.map((l, i) => (
                <motion.div key={l.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link
                    href={l.href}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-[17px] font-semibold ${
                      isActive(l.href) ? "bg-[#ecfdf3] text-[#075e54]" : "text-[#06231a] hover:bg-black/[0.03]"
                    }`}
                  >
                    {l.label}
                    <ArrowUpRight className="h-4 w-4 opacity-40" />
                  </Link>
                </motion.div>
              ))}
              <Link href="https://app.allchat.in/" className="s-btn s-btn-primary mt-2 w-full">
                Open Dashboard
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
