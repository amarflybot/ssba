import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const [owner, repository] = (
  process.env.GITHUB_REPOSITORY || "amarflybot/ssba"
).split("/");
const defaultPath =
  repository.toLowerCase() === `${owner.toLowerCase()}.github.io`
    ? ""
    : `/${repository}`;
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? defaultPath).replace(
  /\/$/,
  "",
);
const siteUrl = (
  process.env.SITE_URL || `https://${owner}.github.io${basePath}`
).replace(/\/$/, "");
const build = spawnSync(
  process.execPath,
  ["node_modules/next/dist/bin/next", "build"],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_STATIC_EXPORT: "true",
      NEXT_PUBLIC_BASE_PATH: basePath,
      SITE_URL: siteUrl,
    },
  },
);
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status || 1);
writeFileSync("out/.nojekyll", "");
console.log(`GitHub Pages files: academy/out (URL: ${siteUrl}/)`);
