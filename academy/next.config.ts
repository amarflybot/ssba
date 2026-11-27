import type { NextConfig } from "next";

const staticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  // The Node enquiry handler is excluded entirely from the Pages export.
  pageExtensions: staticExport
    ? ["tsx", "ts", "jsx", "js"]
    : ["node.ts", "tsx", "ts", "jsx", "js"],
  ...(staticExport
    ? {
        output: "export" as const,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        async redirects() {
          return [
            {
              source: "/summer-camp",
              destination: "/programmes",
              permanent: true,
            },
            { source: "/free-trial", destination: "/trial", permanent: true },
          ];
        },
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                {
                  key: "Referrer-Policy",
                  value: "strict-origin-when-cross-origin",
                },
                { key: "X-Frame-Options", value: "DENY" },
                {
                  key: "Permissions-Policy",
                  value: "camera=(), microphone=(), geolocation=()",
                },
              ],
            },
          ];
        },
      }),
};
export default config;
