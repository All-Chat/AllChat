import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteLinks";

// Served at https://www.allchat.in/robots.txt
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/create-blog"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
