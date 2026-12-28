import type { MetadataRoute } from "next";
import { news } from "@/data/news";
import { nav, siteUrl, topLinks } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...nav, ...topLinks].flatMap((n) => (n.children ?? [n]).map((c) => c.href));
  return [...pages, ...news.map((n) => `/news/${n.slug}`)].map((path) => ({ url: siteUrl + (path === "/" ? "" : path) }));
}
