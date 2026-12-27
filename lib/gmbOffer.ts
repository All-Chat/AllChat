export type GmbPlan = { id: string; name: string; price: number; days: number; best: boolean; limits: Record<string, number> };
export type Offer = { freeDays: number; gst: number; plans: GmbPlan[] };

/** Plans and free days are set in the GMB admin panel, so the pages read them from there. null: not reachable, or signup is closed. */
export async function getOffer(): Promise<Offer | null> {
  try {
    const r = await fetch("https://gmb.allchat.in/api/signup", { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    const d = await r.json();
    if (!r.ok || !d?.on) return null;
    const plans: GmbPlan[] = (Array.isArray(d.plans) ? d.plans : []).map((p: Record<string, unknown>) => ({
      id: String(p.id),
      name: String(p.name),
      price: Number(p.price),
      days: Number(p.days),
      best: p.best === true,
      limits: (p.limits ?? {}) as Record<string, number>,
    }));
    return { freeDays: d.free ? Number(d.days) || 0 : 0, gst: Number(d.gst) || 0, plans: plans.filter((p) => p.price > 0) };
  } catch {
    return null; // the pages work without prices
  }
}
