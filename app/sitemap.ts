import type { MetadataRoute } from "next";
import { SITE_SECTIONS, SITE_URL, getBlogLinks } from "@/lib/siteLinks";

// Served at https://www.allchat.in/sitemap.xml. Rebuilt hourly so new blog posts appear.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = SITE_SECTIONS.flatMap((section) =>
    section.pages.map((p) => ({
      url: p.path === "/" ? SITE_URL : `${SITE_URL}${p.path}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    }))
  );

  const blogs = (await getBlogLinks()).map((b) => ({
    url: `${SITE_URL}/blogs/${b.slug}`,
    lastModified: b.lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...pages, ...blogs];
}
