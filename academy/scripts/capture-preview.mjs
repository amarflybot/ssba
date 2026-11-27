import { chromium } from "playwright";
import { writeFileSync, mkdirSync } from "node:fs";
const root = "docs/qa";
mkdirSync(root, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage();
const results = [];
for (const [width, height] of [
  [1440, 900],
  [390, 844],
]) {
  await page.setViewportSize({ width, height });
  for (const path of ["/", "/coaches", "/gallery", "/fees", "/trial"]) {
    const response = await page.goto("http://127.0.0.1:3210" + path);
    await page.waitForLoadState("networkidle");
    await page.locator(".loading-state").waitFor({state:"detached"});
    await page.locator("h1").waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 650) {
        scrollTo({top:y,behavior:"instant"});
        await new Promise((r) => setTimeout(r, 70));
      }
      scrollTo({top:0,behavior:"instant"});
      await document.fonts.ready;
    });
    await page.locator("img").evaluateAll((images) =>
      images.forEach((image) => {
        image.loading = "eager";
      }),
    );
    await page.waitForFunction(() =>
      [...document.images]
        .filter((i) => i.getBoundingClientRect().width > 0)
        .every((i) => i.complete),
    );
    const file = `${path === "/" ? "home" : path.slice(1)}-${width}x${height}.png`;
    await page.screenshot({ path: `${root}/${file}`, fullPage: true });
    const check = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      brokenImages: [...document.images]
        .filter((i) => i.complete && !i.naturalWidth)
        .map((i) => i.src),
    }));
    results.push({
      path,
      viewport: `${width}x${height}`,
      artifact: file,
      status: response.status(),
      ...check,
    });
  }
}
await page.setViewportSize({ width: 768, height: 1024 });
await page.goto("http://127.0.0.1:3210/");
await page.locator(".hero h1").waitFor();
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: `${root}/home-768x1024.png`, fullPage: true });
writeFileSync(`${root}/visual-checks.json`, JSON.stringify(results, null, 2));
await browser.close();
if (
  results.some((r) => r.overflow || r.brokenImages.length || r.status !== 200)
)
  throw new Error("Preview inspection found a layout or asset problem.");
console.log(
  "Captured desktop/mobile homepage, coaches, gallery, fees and trial. No overflow or broken images.",
);
