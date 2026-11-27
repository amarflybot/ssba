import type { MetadataRoute } from "next";
import { centres } from "@/lib/content";
import { siteUrl } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/about",
    "/coaches",
    "/programmes",
    "/centres",
    "/fees",
    "/gallery",
    "/trial",
    "/contact",
    "/careers",
    "/partnership",
    "/privacy",
    ...centres.map((c) => `/centres/${c.slug}`),
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
