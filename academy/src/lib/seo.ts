import type { Metadata } from "next";
import { isStaticExport } from "./deployment";
export const siteUrl = (
  process.env.SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");
export function pageUrl(path: string) {
  return `${siteUrl}${path}${isStaticExport && !path.endsWith("/") ? "/" : ""}`;
}
export function pageMeta(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: pageUrl(path) },
    openGraph: {
      title: `${title} | SSBA`,
      description,
      url: pageUrl(path),
      type: "website",
      images: [{ url: `${siteUrl}/opengraph-image.png` }],
    },
  };
}
