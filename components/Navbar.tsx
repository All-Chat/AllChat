"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import { DASHBOARD_URL, GMB_URL, WhatsAppIcon } from "@/components/site/ui";

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Docs", href: "/docs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const services = [
  { label: "AllChat", text: "WhatsApp chats, campaigns, chatbots and shop", href: "/allchat", icon: WhatsAppIcon, tile: "bg-[#128c7e]", hover: "hover:bg-[#ecfdf3]", active: "bg-[#ecfdf3]" },
  { label: "AllChat GMB", text: "Google reviews, posts, ranking and bookings", href: "/gmb", icon: MapPin, tile: "bg-[#67599c]", hover: "hover:bg-[#f1eef9]", active: "bg-[#f1eef9]" },
];

const dashboards = [
  { ...services[0], text: "app.allchat.in", href: DASHBOARD_URL },
  { ...services[1], text: "gmb.allchat.in", href: GMB_URL },
];

/** The two services or their dashboards, in the dropdowns on computers and in the menu on phones. */
function ServiceLinks({ items = services, pathname, onPick }: { items?: typeof services; pathname: string; onPick?: () => void }) {
  return items.map((s) => (
    <Link
      key={s.href}
      href={s.href}
      onClick={onPick}
      aria-current={pathname === s.href ? "page" : undefined}
      className={`group/item flex items-center gap-4 rounded-2xl p-3 transition-colors ${s.hover} ${pathname === s.href ? s.active : ""}`}
    >
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white ${s.tile}`}>
        <s.icon className="h-6 w-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15.5px] font-bold text-[#06231a]">{s.label}</span>
        <span className="block text-[13.5px] leading-snug text-[#4b6358]">{s.text}</span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-[#4b6358] transition-transform group-hover/item:translate-x-1" />
    </Link>
  ));
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [drop, setDrop] = useState(false);
  const [dash, setDash] = useState(false);
  const pathname = usePathname() ?? "/";
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 20);
    const hide = y > 400 && y > prev && !open;
    setHidden(hide);
    if (hide) {
      setDrop(false);
      setDash(false);
    }
  });

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href) || (href === "/services" && services.some((s) => s.href === pathname)));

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
              const isServices = l.href === "/services";
              const link = (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setDrop(false)}
                  onMouseEnter={() => setHover(l.href)}
                  className={`relative whitespace-nowrap px-3 py-2 text-[14px] xl:px-4 font-medium transition-colors ${active ? "text-[#075e54]" : "text-[#4b6358] hover:text-[#06231a]"}`}
                >
                  {hover === l.href && (
                    <motion.span layoutId="nav-hover" className="absolute inset-0 rounded-full bg-[#06231a]/[0.05]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  {active && (
                    <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#25d366] to-[#128c7e]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative inline-flex items-center gap-1">
                    {l.label}
                    {isServices && <ChevronDown aria-hidden className={`h-4 w-4 transition-transform duration-300 ${drop ? "rotate-180" : ""}`} />}
                  </span>
                </Link>
              );
              if (!isServices) return link;
              return (
                <div
                  key={l.href}
                  className="relative"
                  onMouseEnter={() => setDrop(true)}
                  onMouseLeave={() => setDrop(false)}
                  onFocus={(e) => e.target.matches(":focus-visible") && setDrop(true)}
                  onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDrop(false)}
                  onKeyDown={(e) => e.key === "Escape" && setDrop(false)}
                >
                  {link}
                  <AnimatePresence>
                    {drop && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-1/2 top-full w-[380px] -translate-x-1/2 pt-4"
                      >
                        <div className="rounded-3xl border border-black/[0.06] bg-white p-2.5 shadow-[0_24px_60px_-20px_rgba(6,35,26,0.35)]">
                          <ServiceLinks pathname={pathname} onPick={() => setDrop(false)} />
                          <Link href="/services" onClick={() => setDrop(false)} className="mt-2 flex items-center justify-between rounded-2xl bg-[#f6faf8] px-4 py-3 text-[14px] font-semibold text-[#075e54] transition-colors hover:bg-[#ecfdf3]">
                            See all our services <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div
              className="relative hidden sm:block"
              onMouseLeave={() => setDash(false)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDash(false)}
              onKeyDown={(e) => e.key === "Escape" && setDash(false)}
            >
              <button
                type="button"
                onClick={() => setDash((d) => !d)}
                aria-expanded={dash}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#06231a] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-all duration-300 hover:bg-[#075e54] hover:shadow-[0_12px_30px_-10px_rgba(7,94,84,0.7)]"
              >
                Open Dashboard
                <ChevronDown aria-hidden className={`h-4 w-4 transition-transform duration-300 ${dash ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {dash && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 top-full w-[300px] pt-4"
                  >
                    <div className="rounded-3xl border border-black/[0.06] bg-white p-2.5 shadow-[0_24px_60px_-20px_rgba(6,35,26,0.35)]">
                      <ServiceLinks items={dashboards} pathname={pathname} onPick={() => setDash(false)} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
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
              className="mx-auto mt-2 max-w-7xl max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border border-white bg-white/95 p-3 shadow-[0_20px_50px_-15px_rgba(7,94,84,0.3)] backdrop-blur-2xl lg:hidden"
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
                  {l.href === "/services" && (
                    <div className="mb-1 ml-4 border-l-2 border-[#d6f3df] pl-2">
                      <ServiceLinks pathname={pathname} />
                    </div>
                  )}
                </motion.div>
              ))}
              <div className="mt-2 border-t border-black/[0.06] pt-3">
                <p className="px-4 pb-1 text-[14px] font-semibold text-[#4b6358]">Open Dashboard</p>
                <ServiceLinks items={dashboards} pathname={pathname} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
