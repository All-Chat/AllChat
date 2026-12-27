import { NextRequest, NextResponse } from "next/server";
import { readResults, type Business } from "@/lib/businessCheck";

const HOUR = 3600_000;
const PER_VISITOR = 5; // searches an hour
// Every search uses one of the monthly SerpApi searches, so visitors can never use them all up.
const PER_DAY = Number(process.env.BUSINESS_CHECK_PER_DAY) || 8;

// shortcut: counted in memory, starts again after a restart; use the database when the site runs in several processes
const visitors = new Map<string, number[]>();
const cache = new Map<string, { at: number; list: Business[] }>();
let day = "";
let used = 0;

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
const BUSY = "The free checks for today are used up. Please come back tomorrow, or start your free days and see everything there.";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const q = typeof body?.q === "string" ? body.q.replace(/\s+/g, " ").trim() : "";
  if (q.length < 3 || q.length > 120) return fail("Write the name of your business and the city.", 400);

  const key = process.env.SERPAPI_KEY?.trim();
  if (!key) {
    console.error("Business check: SERPAPI_KEY is missing in .env.local");
    return fail("The free check is not available right now. Please try again later.", 503);
  }

  const now = Date.now();
  const cacheKey = q.toLowerCase();
  const known = cache.get(cacheKey);
  if (known && now - known.at < 24 * HOUR) return NextResponse.json({ list: known.list });

  // The last address is the one our own nginx wrote. The ones before it can be made up.
  const ip = req.headers.get("x-forwarded-for")?.split(",").pop()?.trim() || "one";
  for (const [k, times] of visitors) if (times.every((t) => now - t >= HOUR)) visitors.delete(k);
  const mine = (visitors.get(ip) ?? []).filter((t) => now - t < HOUR);
  if (mine.length >= PER_VISITOR) return fail("You searched many times in a short while. Please try again in an hour.", 429);

  const today = new Date(now).toISOString().slice(0, 10);
  if (day !== today) {
    day = today;
    used = 0;
  }
  if (used >= PER_DAY) return fail(BUSY, 429);
  used += 1;
  visitors.set(ip, [...mine, now]);

  try {
    const params = new URLSearchParams({ engine: "google_maps", type: "search", hl: "en", q, api_key: key });
    const r = await fetch(`https://serpapi.com/search.json?${params}`, { cache: "no-store", signal: AbortSignal.timeout(25_000) });
    const d = await r.json().catch(() => ({}));
    const why = String(d?.error || "");
    const nothing = /hasn't returned any results|no results/i.test(why);
    if (!nothing && (!r.ok || why)) {
      console.error("Business check:", r.status, why.slice(0, 200));
      return r.status === 429 ? fail(BUSY, 429) : fail("Google Maps did not answer. Please try again in a moment.", 502);
    }
    const list = nothing ? [] : readResults(d);
    if (cache.size >= 500) cache.clear();
    cache.set(cacheKey, { at: now, list });
    return NextResponse.json({ list });
  } catch (err) {
    console.error("Business check:", err instanceof Error ? err.name : "failed"); // never the address: it holds the key
    return fail("Google Maps did not answer. Please try again in a moment.", 502);
  }
}
