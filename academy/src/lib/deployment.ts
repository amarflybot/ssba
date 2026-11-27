export const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Next Link handles basePath itself; public media and fetch URLs need it explicitly.
export function assetPath(path: string) {
  return `${basePath}${path}`;
}
