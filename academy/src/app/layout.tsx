import type { Metadata } from "next";
import Header from "@/components/header";
import { Footer } from "@/components/shared";
import { siteUrl } from "@/lib/seo";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: {
    default: "SSBA | Badminton Coaching in Pune",
    template: "%s | SSBA Pune",
  },
  description:
    "Find your game at Sumit Sadamate Badminton Academy. Beginner, intermediate, advanced and weekend coaching at six Pune centres. Request a free trial.",
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    title: "SSBA | Your game. Next level.",
    description:
      "Badminton coaching for every starting point. Six centres. One love for the game.",
    siteName: "SSBA Badminton Academy",
    type: "website",
    locale: "en_IN",
    images: [
      { url: `${siteUrl}/opengraph-image.png`, width: 1200, height: 630 },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SSBA | Badminton Coaching in Pune",
    images: [`${siteUrl}/opengraph-image.png`],
  },
  robots: { index: true, follow: true },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body id="top">
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
