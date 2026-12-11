import type { MetadataRoute } from "next";
import { site, sitePages } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    changeFrequency: path === "/" || path === "/gallery" ? "monthly" : "yearly",
    priority: path === "/" ? 1 : path === "/privacy-policy" || path === "/terms" ? 0.3 : 0.8,
  }));
}
