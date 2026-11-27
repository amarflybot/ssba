import type { Metadata } from "next";
export const siteUrl = process.env.SITE_URL || "http://localhost:3000";
export function pageMeta(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | SSBA`,
      description,
      url: path,
      type: "website",
      images: [{ url: "/opengraph-image" }],
    },
  };
}
