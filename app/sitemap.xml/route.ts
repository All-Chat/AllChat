import { PAGES_LAST_MODIFIED, SITE_URL, getBlogLinks, sitemapIndexXml, xmlResponse } from "@/lib/siteLinks";

// https://www.allchat.in/sitemap.xml — sitemap index pointing to the pages and blogs sitemaps.
export const revalidate = 3600;

export async function GET() {
  const blogs = await getBlogLinks();
  const latestBlog = blogs.reduce<Date>(
    (max, b) => (b.lastModified > max ? b.lastModified : max),
    new Date(0)
  );

  return xmlResponse(
    sitemapIndexXml([
      { loc: `${SITE_URL}/sitemap-pages.xml`, lastmod: PAGES_LAST_MODIFIED },
      { loc: `${SITE_URL}/sitemap-blogs.xml`, lastmod: blogs.length ? latestBlog : PAGES_LAST_MODIFIED },
    ])
  );
}
