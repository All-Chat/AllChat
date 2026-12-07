// Single source for the site's public pages.
// Used by app/sitemap.ts (XML sitemap) and app/site-map/page.tsx (HTML sitemap).
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";

export const SITE_URL = "https://www.allchat.in";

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
      { label: "Features", path: "/features", changeFrequency: "monthly", priority: 0.9 },
      { label: "Pricing", path: "/pricing", changeFrequency: "monthly", priority: 0.9 },
      { label: "Automotive", path: "/automotive", changeFrequency: "monthly", priority: 0.8 },
      { label: "Docs", path: "/docs", changeFrequency: "weekly", priority: 0.8 },
    ],
  },
  {
    title: "Company",
    pages: [
      { label: "About", path: "/about", changeFrequency: "monthly", priority: 0.7 },
      { label: "Contact", path: "/contact", changeFrequency: "monthly", priority: 0.7 },
      { label: "Blog", path: "/blogs", changeFrequency: "daily", priority: 0.8 },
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
