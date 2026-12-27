// Free business check: turns a SerpApi Google Maps answer into the few public facts we show.
export type Business = {
  id: string;
  name: string;
  address: string;
  kind: string;
  stars: number;
  reviews: number;
  phone: string;
  website: string;
  hours: boolean;
  open: string;
  mapUrl: string;
};

/* eslint-disable @typescript-eslint/no-explicit-any */
const s = (v: unknown, most = 200) => String((Array.isArray(v) ? v[0] : v) ?? "").trim().slice(0, most);

/** One exact match comes as place_results, several as local_results. */
export function readResults(d: any): Business[] {
  const rows: any[] = Array.isArray(d?.local_results) ? d.local_results : d?.place_results ? [d.place_results] : [];
  return rows
    .filter((x) => s(x?.title) && s(x?.place_id))
    .slice(0, 5)
    .map((x) => {
      const website = s(x.website, 500);
      return {
        id: s(x.place_id),
        name: s(x.title),
        address: s(x.address, 300),
        kind: s(x.type, 80),
        stars: Number(x.rating) || 0,
        reviews: Number(x.reviews) || 0,
        phone: s(x.phone, 40),
        website: /^https?:\/\//i.test(website) ? website : "",
        hours: Boolean(x.operating_hours || x.hours || x.open_state),
        open: s(x.open_state, 80),
        mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s(x.title))}&query_place_id=${encodeURIComponent(s(x.place_id))}`,
      };
    });
}

export type Check = { ok: boolean; title: string; tip: string };

export function checksFor(b: Business): Check[] {
  return [
    { ok: !!b.phone, title: "Phone number", tip: b.phone || "Add a number, so people can call you straight from Google." },
    { ok: !!b.website, title: "Website", tip: b.website ? "Linked on your profile." : "Add your website or a booking page." },
    { ok: b.hours, title: "Opening hours", tip: b.hours ? b.open || "Shown on your profile." : "Add your hours, so nobody comes to a closed door." },
    { ok: b.stars >= 4, title: "Rating of 4 stars or more", tip: b.stars ? `You have ${b.stars} now.` : "No rating yet. Ask your first customers." },
    { ok: b.reviews >= 25, title: "At least 25 reviews", tip: `You have ${b.reviews} now.${b.reviews >= 25 ? "" : " A QR code at the counter helps."}` },
  ];
}
