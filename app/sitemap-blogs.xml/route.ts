import { SITE_URL, getBlogLinks, urlsetXml, xmlResponse } from "@/lib/siteLinks";

// https://www.allchat.in/sitemap-blogs.xml — every blog post, read from MongoDB.
export const revalidate = 3600;

export async function GET() {
  const blogs = await getBlogLinks();
  const entries = blogs.map((b) => ({
    loc: `${SITE_URL}/blogs/${b.slug}`,
    lastmod: b.lastModified,
    changefreq: "monthly",
    priority: 0.6,
  }));
  return xmlResponse(urlsetXml(entries));
}
