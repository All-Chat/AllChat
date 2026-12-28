"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Droplets,
  FileSpreadsheet,
  Hash,
  Kanban,
  LayoutTemplate,
  Lightbulb,
  MapPinned,
  Megaphone,
  Menu,
  MessageCircle,
  Rocket,
  Search,
  Share2,
  ShoppingBag,
  Store,
  Users,
  Wallet,
  Workflow,
  X,
} from "lucide-react";
import { EASE } from "@/components/site/motion";
import { ProductSwitch, type Product } from "@/components/site/ProductSwitch";
import { DASHBOARD_URL, GMB_URL } from "@/components/site/ui";
import { GROUPS, type Article, type Block, type Group } from "./content";
import { GMB_GROUPS } from "./gmb/content";

const flatten = (groups: Group[]) => groups.flatMap((g) => g.articles.map((a) => ({ ...a, group: g.title, groupId: g.id })));
type FlatArticle = ReturnType<typeof flatten>[number];

const DOCS = {
  allchat: {
    name: "AllChat",
    groups: GROUPS,
    articles: flatten(GROUPS),
    sub: "Step-by-step guides for every part of AllChat, from connecting WhatsApp to flows, ads and the REST API.",
    placeholder: "Search the docs: carousel, tickets, API…",
    dashboard: DASHBOARD_URL,
  },
  gmb: {
    name: "AllChat GMB",
    groups: GMB_GROUPS,
    articles: flatten(GMB_GROUPS),
    sub: "Step-by-step guides for your Google business, from connecting Google to your first workflow.",
    placeholder: "Search the docs: reviews, bookings, ranking…",
    dashboard: GMB_URL,
  },
};

const ICONS: Record<string, typeof Rocket> = {
  rocket: Rocket,
  message: MessageCircle,
  megaphone: Megaphone,
  droplets: Droplets,
  workflow: Workflow,
  bag: ShoppingBag,
  kanban: Kanban,
  sheet: FileSpreadsheet,
  users: Users,
  code: Code2,
  wallet: Wallet,
  store: Store,
  map: MapPinned,
  template: LayoutTemplate,
  share: Share2,
};

/** Renders **bold** and `code` inside plain strings. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**")) return <strong key={i} className="font-semibold text-[#06231a]">{p.slice(2, -2)}</strong>;
        if (p.startsWith("`")) return <code key={i} className="s-code-inline">{p.slice(1, -1)}</code>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

function CodeBlock({ title, code, lang }: { title: string; code: string; lang?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="group overflow-hidden rounded-2xl border border-[#0d2a22] bg-[#0a1a15]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="text-[12.5px] font-medium text-white/60">
          {title} {lang && <span className="ml-2 rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10.5px] uppercase text-white/50">{lang}</span>}
        </span>
        <button
          onClick={() => {
            navigator.clipboard?.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="flex items-center gap-1 rounded-md px-2 py-1 text-[11.5px] text-white/60 transition hover:bg-white/10 hover:text-white"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-[#25d366]" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-[#d7f5e3]">{code}</pre>
    </div>
  );
}

function RenderBlock({ b }: { b: Block }) {
  switch (b.type) {
    case "p":
      return (
        <p className="text-[15.5px] leading-[1.75] text-[#4b6358]">
          <Rich text={b.text} />
        </p>
      );
    case "h":
      return <h3 className="pt-2 text-[17px] font-bold text-[#06231a]">{b.text}</h3>;
    case "steps":
      return (
        <ol className="space-y-3">
          {b.items.map((s, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
              className="group flex gap-4 rounded-xl border border-black/[0.06] bg-white p-4 transition-all duration-300 hover:border-[#25d366]/40 hover:shadow-[0_10px_24px_-18px_rgba(18,140,126,0.6)]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ecfdf3] text-[13px] font-bold text-[#075e54] transition-colors group-hover:bg-[#25d366] group-hover:text-white">
                {i + 1}
              </span>
              <span className="pt-0.5 text-[15px] leading-relaxed text-[#4b6358]">
                <Rich text={s} />
              </span>
            </motion.li>
          ))}
        </ol>
      );
    case "cards":
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {b.items.map(([t, d]) => (
            <div key={t} className="rounded-xl border border-black/[0.06] bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25d366]/40 hover:shadow-[0_12px_24px_-18px_rgba(18,140,126,0.6)]">
              <div className="flex items-center gap-2 text-[14.5px] font-semibold text-[#06231a]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#25d366]" />
                {t}
              </div>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#4b6358]">{d}</p>
            </div>
          ))}
        </div>
      );
    case "list":
      return (
        <ul className="space-y-2.5">
          {b.items.map((s, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-[#4b6358]">
              <Check className="mt-1 h-4 w-4 shrink-0 text-[#25d366]" />
              <span>
                <Rich text={s} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "chips":
      return (
        <div className="flex flex-wrap gap-2">
          {b.items.map((c) => (
            <span key={c} className="rounded-full border border-[#d6f3df] bg-[#f3fcf6] px-3 py-1.5 text-[13px] font-medium text-[#075e54] transition hover:border-[#25d366]">
              {c}
            </span>
          ))}
        </div>
      );
    case "tip":
      return (
        <div className="flex gap-3 rounded-xl border border-[#c8efd6] bg-[#f0fcf4] p-4 text-[14.5px] leading-relaxed text-[#0b3b31]">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#128c7e]" />
          <span>
            <Rich text={b.text} />
          </span>
        </div>
      );
    case "warn":
      return (
        <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-[14.5px] leading-relaxed text-amber-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <span>
            <Rich text={b.text} />
          </span>
        </div>
      );
    case "code":
      return <CodeBlock title={b.title} code={b.code} lang={b.lang} />;
    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border border-black/[0.06] bg-white">
          <table className="w-full min-w-[420px] text-left text-[14px]">
            <thead>
              <tr className="border-b border-black/[0.06] bg-[#f6faf8]">
                {b.head.map((h) => (
                  <th key={h} className="px-4 py-3 text-[12px] font-bold uppercase tracking-wider text-[#4b6358]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="border-b border-black/[0.05] transition-colors last:border-0 hover:bg-[#f6fcf8]">
                  {r.map((c, j) => (
                    <td key={j} className={`px-4 py-3 ${j === 0 ? "font-medium text-[#06231a]" : "text-[#4b6358]"} ${/^(GET|POST)$/.test(c) ? "font-mono text-[12.5px] font-bold text-[#128c7e]" : ""} ${c.startsWith("/") || c.includes(".") && !c.includes(" ") ? "font-mono text-[13px]" : ""}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

function ArticleView({ a }: { a: Article }) {
  const [copied, setCopied] = useState(false);
  return (
    <motion.article
      id={a.id}
      data-doc
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      transition={{ duration: 0.7, ease: EASE }}
      className="scroll-mt-28 border-b border-black/[0.06] py-12 first:pt-4 last:border-0"
    >
      {a.path && <div className="mb-3 text-[12.5px] font-medium text-[#128c7e]">{a.path}</div>}
      <div className="group flex items-center gap-3">
        <h2 className="text-[26px] font-bold tracking-tight text-[#06231a] sm:text-[28px]">{a.title}</h2>
        {a.isNew && <span className="rounded-full bg-[#25d366] px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-white">New</span>}
        <button
          aria-label="Copy link to this section"
          onClick={() => {
            navigator.clipboard?.writeText(`${location.origin}${location.pathname}#${a.id}`);
            history.replaceState(null, "", `#${a.id}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="flex h-7 w-7 items-center justify-center rounded-md text-[#4b6358] opacity-0 transition hover:bg-black/5 group-hover:opacity-100"
        >
          {copied ? <Check className="h-4 w-4 text-[#25d366]" /> : <Hash className="h-4 w-4" />}
        </button>
      </div>
      <p className="mt-3 text-[16.5px] leading-relaxed text-[#4b6358]">
        <Rich text={a.intro} />
      </p>
      {a.blocks.length > 0 && (
        <div className="mt-6 space-y-5">
          {a.blocks.map((b, i) => (
            <RenderBlock key={i} b={b} />
          ))}
        </div>
      )}
    </motion.article>
  );
}

function SearchBox({ articles, placeholder, onPick }: { articles: FlatArticle[]; placeholder: string; onPick: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [focus, setFocus] = useState(false);
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    return articles.filter((a) => `${a.title} ${a.intro} ${a.group} ${a.path ?? ""} ${JSON.stringify(a.blocks)}`.toLowerCase().includes(t)).slice(0, 8);
  }, [q, articles]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const pick = (id: string) => {
    onPick(id);
    setQ("");
    inputRef.current?.blur();
  };

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className={`flex items-center gap-3 rounded-2xl border bg-white px-4 py-3.5 transition-all duration-300 ${focus ? "border-[#25d366] shadow-[0_0_0_4px_rgba(37,211,102,0.15)]" : "border-black/10 shadow-sm"}`}>
        <Search className="h-5 w-5 text-[#4b6358]" />
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setSel(0);
          }}
          onFocus={() => setFocus(true)}
          onBlur={() => setTimeout(() => setFocus(false), 150)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") setSel((s) => Math.min(s + 1, results.length - 1));
            if (e.key === "ArrowUp") setSel((s) => Math.max(s - 1, 0));
            if (e.key === "Enter" && results[sel]) pick(results[sel].id);
            if (e.key === "Escape") setQ("");
          }}
          placeholder={placeholder}
          aria-label="Search the docs"
          className="flex-1 bg-transparent text-[15px] text-[#06231a] outline-none placeholder:text-[#9cb3a8]"
        />
        <kbd className="hidden rounded-md border border-black/10 bg-[#f6faf8] px-1.5 py-0.5 text-[11px] font-medium text-[#4b6358] sm:block">Ctrl K</kbd>
      </div>
      <AnimatePresence>
        {focus && q && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-black/10 bg-white text-left shadow-[0_24px_50px_-20px_rgba(7,94,84,0.4)]"
          >
            {results.length === 0 ? (
              <div className="px-4 py-5 text-[14px] text-[#4b6358]">No results for “{q}”.</div>
            ) : (
              results.map((r, i) => (
                <button
                  key={r.id}
                  onMouseDown={() => pick(r.id)}
                  onMouseEnter={() => setSel(i)}
                  className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition ${i === sel ? "bg-[#f0fcf4]" : ""}`}
                >
                  <div className="min-w-0">
                    <div className="text-[14.5px] font-semibold text-[#06231a]">{r.title}</div>
                    <div className="truncate text-[12.5px] text-[#4b6358]">
                      {r.group} · {r.intro}
                    </div>
                  </div>
                  <ArrowRight className={`h-4 w-4 shrink-0 text-[#25d366] transition ${i === sel ? "opacity-100" : "opacity-0"}`} />
                </button>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Sidebar({ groups, active, onNavigate }: { groups: Group[]; active: string; onNavigate: (id: string) => void }) {
  const activeGroup = groups.find((g) => g.articles.some((a) => a.id === active))?.id;
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  return (
    <nav className="space-y-1 pb-10">
      {groups.map((g) => {
        const Icon = ICONS[g.icon] ?? BookOpen;
        const isOpen = !closed[g.id];
        const isActiveGroup = activeGroup === g.id;
        return (
          <div key={g.id}>
            <button
              onClick={() => setClosed((c) => ({ ...c, [g.id]: isOpen }))}
              className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] font-semibold transition ${isActiveGroup ? "text-[#075e54]" : "text-[#06231a] hover:bg-black/[0.03]"}`}
            >
              <Icon className={`h-4 w-4 ${isActiveGroup ? "text-[#25d366]" : "text-[#4b6358]"}`} />
              <span className="flex-1">{g.title}</span>
              <ChevronDown className={`h-3.5 w-3.5 text-[#4b6358] transition-transform duration-300 ${isOpen ? "" : "-rotate-90"}`} />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: EASE }} className="overflow-hidden">
                  <div className="relative ml-[17px] border-l border-black/[0.07] py-1 pl-3">
                    {g.articles.map((a) => {
                      const on = active === a.id;
                      return (
                        <button
                          key={a.id}
                          onClick={() => onNavigate(a.id)}
                          className={`relative flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[13.5px] transition ${on ? "font-semibold text-[#075e54]" : "text-[#4b6358] hover:text-[#06231a]"}`}
                        >
                          {on && (
                            <motion.span layoutId="docs-active" className="absolute inset-0 -left-[13px] rounded-md border-l-2 border-[#25d366] bg-[#ecfdf3]" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                          )}
                          <span className="relative">{a.title}</span>
                          {a.isNew && <span className="relative rounded bg-[#25d366]/15 px-1 text-[9.5px] font-bold uppercase text-[#128c7e]">New</span>}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
}

export default function DocsView({ product }: { product: Product }) {
  const { groups, articles: flat, ...doc } = DOCS[product];
  const [active, setActive] = useState(groups[0].articles[0].id);
  const [drawer, setDrawer] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-20% 0px -70% 0px" }
    );
    document.querySelectorAll("[data-doc]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (id: string) => {
    setDrawer(false);
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  const currentGroup = groups.find((g) => g.articles.some((a) => a.id === active)) ?? groups[0];
  const idx = flat.findIndex((a) => a.id === active);

  return (
    <div className="bg-[#fbfbf8] text-[#06231a]">
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#25d366] to-[#128c7e]" />

      {/* Header */}
      <section className="s-mesh relative overflow-hidden border-b border-black/5 pb-14 pt-36">
        <div className="s-grid s-mask-fade pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-4xl px-5 text-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
            <div className="mb-7"><ProductSwitch base="/docs" current={product} /></div>
            <h1 className="s-display text-[36px] text-[#06231a] sm:text-5xl">{doc.name} guides</h1>
            <p className="mx-auto mt-4 max-w-2xl text-[17px] leading-relaxed text-[#4b6358]">
              {doc.sub}
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: EASE }} className="relative z-20 mt-8">
            <SearchBox articles={flat} placeholder={doc.placeholder} onPick={go} />
          </motion.div>
        </div>

        <motion.div
          initial="h"
          animate="s"
          variants={{ h: {}, s: { transition: { staggerChildren: 0.04, delayChildren: 0.2 } } }}
          className="relative mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-3 px-5 sm:grid-cols-3 lg:grid-cols-6"
        >
          {groups.slice(0, 12).map((g) => {
            const Icon = ICONS[g.icon] ?? BookOpen;
            return (
              <motion.button
                key={g.id}
                variants={{ h: { opacity: 0, y: 14 }, s: { opacity: 1, y: 0 } }}
                onClick={() => go(g.articles[0].id)}
                className="group flex flex-col items-start gap-2 rounded-2xl border border-black/[0.06] bg-white/80 p-4 text-left backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-[#25d366]/40 hover:shadow-[0_16px_30px_-20px_rgba(18,140,126,0.7)]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ecfdf3] text-[#075e54] transition-colors duration-300 group-hover:bg-[#25d366] group-hover:text-white">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span className="text-[13.5px] font-semibold text-[#06231a]">{g.title}</span>
                <span className="text-[11.5px] text-[#4b6358]">{g.articles.length} {g.articles.length === 1 ? "guide" : "guides"}</span>
              </motion.button>
            );
          })}
        </motion.div>
      </section>

      {/* Mobile section bar */}
      <div className="sticky top-[76px] z-30 border-b border-black/5 bg-[#fbfbf8]/90 px-5 py-2.5 backdrop-blur-xl lg:hidden">
        <button onClick={() => setDrawer(true)} className="flex w-full items-center justify-between rounded-xl border border-black/10 bg-white px-4 py-2.5 text-[14px] font-semibold">
          <span className="flex items-center gap-2">
            <Menu className="h-4 w-4" /> {currentGroup.title}
          </span>
          <span className="truncate pl-3 text-[13px] font-normal text-[#4b6358]">{flat[idx]?.title}</span>
        </button>
      </div>
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} className="fixed inset-0 z-[70] bg-black/30 lg:hidden" />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: EASE }}
              className="fixed inset-y-0 left-0 z-[80] w-[300px] overflow-y-auto bg-white p-5 shadow-2xl lg:hidden"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[15px] font-bold">Documentation</span>
                <button onClick={() => setDrawer(false)} className="rounded-lg p-1.5 hover:bg-black/5" aria-label="Close">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <Sidebar groups={groups} active={active} onNavigate={go} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Body */}
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)_200px] lg:px-8">
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2 pt-10 s-noscrollbar">
            <Sidebar groups={groups} active={active} onNavigate={go} />
          </div>
        </aside>

        <main className="min-w-0 max-w-3xl py-6">
          {groups.map((g) => (
            <section key={g.id} className="pt-6">
              <div className="flex items-center gap-3 pt-6 text-[12px] font-bold uppercase tracking-[0.16em] text-[#128c7e]">
                {g.title}
                <span className="h-px flex-1 bg-gradient-to-r from-[#25d366]/40 to-transparent" />
              </div>
              {g.articles.map((a) => (
                <ArticleView key={a.id} a={a} />
              ))}
            </section>
          ))}

          <div className="mt-10 rounded-2xl border border-black/[0.06] bg-white p-8 text-center">
            <h3 className="text-xl font-bold">Still need help?</h3>
            <p className="mt-2 text-[15px] text-[#4b6358]">Our team answers within business hours, Monday to Saturday.</p>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="s-btn s-btn-primary">
                Contact support
              </Link>
              <a href={doc.dashboard} className="s-btn s-btn-ghost">
                Open dashboard
              </a>
            </div>
          </div>
        </main>

        <aside className="hidden xl:block">
          <div className="sticky top-24 pt-12">
            <div className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#4b6358]">In this section</div>
            <div className="mt-3 space-y-0.5 border-l border-black/[0.07]">
              {currentGroup.articles.map((a) => (
                <button
                  key={a.id}
                  onClick={() => go(a.id)}
                  className={`-ml-px block w-full border-l-2 py-1.5 pl-4 text-left text-[13px] transition ${active === a.id ? "border-[#25d366] font-semibold text-[#075e54]" : "border-transparent text-[#4b6358] hover:text-[#06231a]"}`}
                >
                  {a.title}
                </button>
              ))}
            </div>
            {product === "allchat" && (
              <div className="mt-8 rounded-xl border border-[#d6f3df] bg-[#f3fcf6] p-4">
                <div className="text-[13px] font-semibold text-[#075e54]">Building an integration?</div>
                <button onClick={() => go("rest-api")} className="group mt-2 flex items-center gap-1 text-[12.5px] font-semibold text-[#128c7e]">
                  Read the API guide <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
