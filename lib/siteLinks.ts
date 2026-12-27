// Single source for the site's public pages.
// Used by the XML sitemaps (app/sitemap.xml, app/sitemap-pages.xml, app/sitemap-blog.xml)
// and the HTML sitemap (app/site-map/page.tsx).
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";

export const SITE_URL = "https://www.allchat.in";

// Last time the static pages changed. Update this when you edit or add a page,
// so search engines see a real <lastmod> instead of "now" on every request.
export const PAGES_LAST_MODIFIED = new Date("2026-12-27T00:00:00Z");

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

export const absoluteUrl = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

type UrlEntry = { loc: string; lastmod: Date; changefreq?: string; priority?: number };

export function urlsetXml(entries: UrlEntry[]): string {
  const body = entries
    .map(
      (e) =>
        `  <url>\n    <loc>${escapeXml(e.loc)}</loc>\n    <lastmod>${e.lastmod.toISOString()}</lastmod>` +
        (e.changefreq ? `\n    <changefreq>${e.changefreq}</changefreq>` : "") +
        (e.priority != null ? `\n    <priority>${e.priority.toFixed(1)}</priority>` : "") +
        `\n  </url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export function sitemapIndexXml(sitemaps: { loc: string; lastmod: Date }[]): string {
  const body = sitemaps
    .map((s) => `  <sitemap>\n    <loc>${escapeXml(s.loc)}</loc>\n    <lastmod>${s.lastmod.toISOString()}</lastmod>\n  </sitemap>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`;
}

export const xmlResponse = (xml: string) =>
  new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });

export type SitePage = {
  label: string;
  path: string;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
};

export type SiteSection = { title: string; pages: SitePage[] };

export const SITE_SECTIONS: SiteSection[] = [
  {
    title: "Main",
    pages: [
      { label: "Home", path: "/", changeFrequency: "weekly", priority: 1 },
      { label: "Our Services", path: "/services", changeFrequency: "monthly", priority: 0.9 },
      { label: "AllChat", path: "/allchat", changeFrequency: "monthly", priority: 0.9 },
      { label: "AllChat GMB", path: "/gmb", changeFrequency: "monthly", priority: 0.9 },
      { label: "AllChat Features", path: "/features", changeFrequency: "monthly", priority: 0.9 },
      { label: "AllChat Pricing", path: "/pricing", changeFrequency: "monthly", priority: 0.9 },
      { label: "AllChat GMB Pricing", path: "/pricing/gmb", changeFrequency: "monthly", priority: 0.9 },
      { label: "Automotive", path: "/automotive", changeFrequency: "monthly", priority: 0.8 },
      { label: "AllChat Docs", path: "/docs", changeFrequency: "weekly", priority: 0.8 },
      { label: "AllChat GMB Docs", path: "/docs/gmb", changeFrequency: "weekly", priority: 0.8 },
    ],
  },
  {
    title: "Company",
    pages: [
      { label: "About", path: "/about", changeFrequency: "monthly", priority: 0.7 },
      { label: "Contact", path: "/contact", changeFrequency: "monthly", priority: 0.7 },
      { label: "Blog", path: "/blog", changeFrequency: "daily", priority: 0.8 },
      { label: "Authors", path: "/author", changeFrequency: "monthly", priority: 0.5 },
    ],
  },
  {
    title: "Legal",
    pages: [
      { label: "Privacy Policy", path: "/privacy-policy", changeFrequency: "yearly", priority: 0.4 },
      { label: "Terms of Service", path: "/terms", changeFrequency: "yearly", priority: 0.4 },
      { label: "Data Deletion", path: "/data-deletion", changeFrequency: "yearly", priority: 0.4 },
      { label: "Cookie Policy", path: "/cookie-policy", changeFrequency: "yearly", priority: 0.4 },
      { label: "Acceptable Use", path: "/acceptable-use", changeFrequency: "yearly", priority: 0.4 },
      { label: "Security", path: "/security", changeFrequency: "yearly", priority: 0.4 },
      { label: "Sitemap", path: "/site-map", changeFrequency: "monthly", priority: 0.3 },
    ],
  },
];

export type BlogLink = { title: string; slug: string; lastModified: Date };

// Blog posts from MongoDB. Returns [] if the database can't be reached,
// so the sitemaps still render the static pages.
export async function getBlogLinks(): Promise<BlogLink[]> {
  try {
    await connectDB();
    const docs = (await Blog.find({}, { title: 1, slug: 1, createdAt: 1, updatedAt: 1 })
      .sort({ createdAt: -1 })
      .lean()) as any[];
    return docs
      .filter((d) => d.slug)
      .map((d) => ({
        title: d.title || d.slug,
        slug: d.slug,
        lastModified: new Date(d.updatedAt || d.createdAt || Date.now()),
      }));
  } catch (err) {
    console.error("Sitemap: could not load blog posts", err);
    return [];
  }
}
