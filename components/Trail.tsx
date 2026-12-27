"use client";

import { usePathname } from "next/navigation";
import { JsonLd, SITE } from "./JsonLd";

/** Shows Google where a page belongs: Home > AllChat Pricing > AllChat GMB Pricing. `names` has the name of every page; `last` is for a page that is not in it, like a blog post. */
export function Trail({ names, last }: { names: Record<string, string>; last?: string }) {
  const path = usePathname(), parts = path.split("/").filter(Boolean);
  const steps = parts.map((_, i) => `/${parts.slice(0, i + 1).join("/")}`).map((url) => ({ url, name: names[url] || (url === path ? last : "") })).filter((s) => s.name);
  if (!steps.length || steps[steps.length - 1].url !== path) return null;
  return <JsonLd data={{ "@type": "BreadcrumbList", itemListElement: [{ url: "", name: "Home" }, ...steps].map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, item: SITE + s.url })) }} />;
}
