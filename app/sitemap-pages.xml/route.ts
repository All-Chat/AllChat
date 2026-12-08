import { PAGES_LAST_MODIFIED, SITE_SECTIONS, absoluteUrl, urlsetXml, xmlResponse } from "@/lib/siteLinks";

// https://www.allchat.in/sitemap-pages.xml — every static page (home, features, legal, ...).
export const revalidate = 3600;

export async function GET() {
  const entries = SITE_SECTIONS.flatMap((section) =>
    section.pages.map((p) => ({
      loc: absoluteUrl(p.path),
      lastmod: PAGES_LAST_MODIFIED,
      changefreq: p.changeFrequency,
      priority: p.priority,
    }))
  );
  return xmlResponse(urlsetXml(entries));
}
