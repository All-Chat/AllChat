"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, ExternalLink, Loader2, MapPin, Search, Star, X } from "lucide-react";
import { checksFor, type Business } from "@/lib/businessCheck";
import { GMB_SIGNUP_URL } from "./ui";

export function Stars({ n, className = "h-4 w-4" }: { n: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${n} of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="relative">
          <Star className={`${className} fill-[#e5e2ee] text-[#e5e2ee]`} />
          {/* Gold only as far as the rating goes: 4.8 fills 80% of the fifth star. */}
          <Star className={`${className} absolute inset-0 fill-[#e8b65a] text-[#e8b65a]`} style={{ clipPath: `inset(0 ${100 - Math.min(1, Math.max(0, n - i + 1)) * 100}% 0 0)` }} />
        </span>
      ))}
    </span>
  );
}

function Result({ b, onBack }: { b: Business; onBack?: () => void }) {
  const checks = checksFor(b);
  const good = checks.filter((c) => c.ok).length;
  return (
    <div className="g-card overflow-hidden text-left">
      <div className="grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:p-8">
        <div className="min-w-0">
          <h3 className="text-2xl font-bold text-[#332e49]">{b.name}</h3>
          {b.kind && <p className="mt-1 text-[15px] text-[#615c75]">{b.kind}</p>}
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[15px] text-[#332e49]">
            {b.stars ? (
              <>
                <b>{b.stars.toFixed(1)}</b> <Stars n={b.stars} /> <span className="text-[#615c75]">{b.reviews.toLocaleString("en-IN")} reviews</span>
              </>
            ) : (
              <span className="text-[#615c75]">No reviews yet</span>
            )}
          </div>
          {b.address && (
            <p className="mt-3 flex items-start gap-2 text-[14.5px] leading-relaxed text-[#615c75]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {b.address}
            </p>
          )}
          <a href={b.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#67599c] underline-offset-4 hover:underline">
            See it on Google Maps <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="flex items-center gap-3 self-start rounded-2xl bg-[#f1eef9] px-5 py-4 sm:block sm:text-center">
          <div className="s-display text-4xl text-[#51457e]">
            {good}/{checks.length}
          </div>
          <div className="text-[13px] font-medium text-[#615c75]">basics done</div>
        </div>
      </div>
      <ul className="grid border-t border-[#ece9f4] sm:grid-cols-2">
        {checks.map((c) => (
          <li key={c.title} className="flex gap-3 border-b border-[#ece9f4] px-6 py-4 sm:px-8">
            <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${c.ok ? "bg-[#e3f3ea] text-[#2f7a55]" : "bg-[#fbeedb] text-[#925f14]"}`}>
              {c.ok ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <X className="h-3.5 w-3.5" strokeWidth={3} />}
            </span>
            <span className="min-w-0">
              <span className="block text-[15px] font-semibold text-[#332e49]">
                {c.title}
                <span className="sr-only">{c.ok ? ": done" : ": missing"}</span>
              </span>
              <span className="block break-words text-[14px] text-[#615c75]">{c.tip}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-3 bg-[#fbfafd] p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-[14.5px] text-[#615c75]">Is this your business? Manage it with AllChat GMB.</p>
        <div className="flex flex-col gap-2 sm:flex-row">
          {onBack && (
            <button type="button" onClick={onBack} className="s-btn g-btn-ghost">
              Other results
            </button>
          )}
          <a href={GMB_SIGNUP_URL} className="s-btn g-btn">
            Start free <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

/** Free look at any business on Google Maps. Used on the home page and on /gmb. */
export function BusinessCheck() {
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [list, setList] = useState<Business[] | null>(null);
  const [picked, setPicked] = useState<Business | null>(null);

  const search = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    setList(null);
    setPicked(null);
    try {
      const r = await fetch("/api/business-check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !Array.isArray(d.list)) throw new Error(d.error || "Something went wrong. Please try again.");
      setList(d.list);
      if (d.list.length === 1) setPicked(d.list[0]);
    } catch (err) {
      setError(err instanceof TypeError ? "No connection. Please try again." : (err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      <form onSubmit={search} className="g-card flex flex-col gap-2 p-2 sm:flex-row sm:rounded-full">
        <label className="flex min-w-0 flex-1 items-center gap-3 rounded-full px-4 py-3 focus-within:ring-2 focus-within:ring-[#a598d1]">
          <Search className="h-5 w-5 shrink-0 text-[#67599c]" />
          <span className="sr-only">Business name and city</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            required
            minLength={3}
            maxLength={120}
            placeholder="Business name and city"
            className="min-w-0 flex-1 bg-transparent text-[16px] text-[#332e49] outline-none placeholder:text-[#76718a]"
          />
        </label>
        <button type="submit" disabled={busy} className="s-btn g-btn">
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          {busy ? "Looking…" : "Check for free"}
        </button>
      </form>
      <p className="mt-3 text-center text-[13.5px] text-[#615c75]">No login needed. Shows only what everybody can see on Google Maps.</p>

      <div aria-live="polite" className="mt-6 empty:hidden">
        {error && <p className="rounded-2xl border border-[#f0d9b5] bg-[#fdf6ea] px-5 py-4 text-center text-[15px] text-[#7a4f10]">{error}</p>}
        {list?.length === 0 && (
          <p className="g-card px-5 py-5 text-center text-[15px] text-[#615c75]">Google Maps shows nothing for this. Check the spelling, or add the city or area.</p>
        )}
        {picked ? (
          <Result b={picked} onBack={list && list.length > 1 ? () => setPicked(null) : undefined} />
        ) : (
          list &&
          list.length > 1 && (
            <div className="g-card overflow-hidden text-left">
              <p className="border-b border-[#ece9f4] px-6 py-4 text-[15px] font-semibold text-[#332e49]">Which one is yours?</p>
              {list.map((b) => (
                <button key={b.id} type="button" onClick={() => setPicked(b)} className="group flex w-full items-center gap-4 border-b border-[#ece9f4] px-6 py-4 text-left transition-colors last:border-0 hover:bg-[#f7f5fc]">
                  <MapPin className="h-5 w-5 shrink-0 text-[#8576b9]" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-[#332e49]">{b.name}</span>
                    <span className="block truncate text-[14px] text-[#615c75]">{b.address || b.kind}</span>
                    {b.stars > 0 && (
                      <span className="mt-1 flex items-center gap-1.5 text-[14px] font-semibold text-[#332e49]">
                        {b.stars.toFixed(1)} <Stars n={b.stars} />
                      </span>
                    )}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#8576b9] transition-transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}
