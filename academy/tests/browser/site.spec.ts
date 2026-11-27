import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdirSync, writeFileSync } from "node:fs";
const isPages = process.env.TEST_STATIC_EXPORT === "true";
const basePath = process.env.TEST_BASE_PATH || "";
const at = (path: string) => `${basePath}${path}`;
const qa =
  process.env.QA_OUTPUT_DIR || (isPages ? "test-results/pages" : "docs/qa");
mkdirSync(qa, { recursive: true });
const routes = [
  "/",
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
  "/centres/dhanori",
  "/centres/kharadi",
  "/centres/wagholi-awhalwadi",
  "/centres/mundhwa",
  "/centres/wagholi-ivy-estate",
  "/centres/wagholi-bakori",
];
test("all public pages render, have a single title and pass automated accessibility checks", async ({
  page,
}) => {
  test.setTimeout(180000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const audits = [];
  for (const route of routes) {
    const response = await page.goto(at(route));
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.evaluate(() => document.fonts.ready);
    const a = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    audits.push({
      route,
      violations: a.violations.map((x) => ({
        id: x.id,
        impact: x.impact,
        nodes: x.nodes.map((n) => ({
          target: n.target,
          summary: n.failureSummary,
        })),
      })),
      incomplete: a.incomplete.map((x) => ({
        id: x.id,
        description: x.description,
      })),
    });
  }
  writeFileSync(`${qa}/accessibility.json`, JSON.stringify(audits, null, 2));
  expect(errors).toEqual([]);
  expect(audits.filter((a) => a.violations.length)).toEqual([]);
});
test("centre filters, empty state and selection preserve the trial context", async ({
  page,
}) => {
  await page.goto(at("/centres"));
  await page.getByRole("button", { name: "Wagholi", exact: true }).click();
  await expect(page.locator(".centre-card")).toHaveCount(3);
  await page
    .getByRole("searchbox", { name: "Search centres" })
    .fill("no such venue");
  await expect(
    page.getByRole("heading", { name: "No centres match that search." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Show all centres" }).click();
  await expect(page.locator(".centre-card")).toHaveCount(6);
  await page
    .getByRole("link", { name: "Arya Sports Hub", exact: true })
    .click();
  await page.getByRole("link", { name: "Request a trial here" }).click();
  await expect(page.locator("#centre")).toHaveValue("kharadi");
});
test("fee controls update regular prices but preserve the weekend option", async ({
  page,
}) => {
  await page.goto(at("/fees"));
  await expect(page.locator(".fee-amount").first()).toHaveText("₹3,000");
  await page.getByRole("button", { name: "5 days / week" }).click();
  await expect(page.locator(".fee-amount").first()).toHaveText("₹4,000");
  await expect(page.locator(".fee-amount").last()).toHaveText("₹3,000");
});
test("photo and video viewers work with keyboard, restore focus and play local media", async ({
  page,
}) => {
  await page.goto(at("/"));
  const trigger = page.getByRole("button", { name: /Step onto our court/ });
  await trigger.click();
  await expect(
    page.getByRole("dialog", { name: "SSBA training video" }),
  ).toBeVisible();
  const video = page.locator("dialog video");
  await video.evaluate(async (v: HTMLVideoElement) => {
    v.muted = true;
    await v.play();
  });
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(0);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await page.goto(at("/gallery"));
  const photo = page.getByRole("button", { name: /Enlarge photo:/ }).first();
  await photo.click();
  await expect(
    page.getByRole("dialog", { name: "Academy photo viewer" }),
  ).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".lightbox-bottom p span")).toHaveText("2 / 9");
  await page.keyboard.press("Escape");
  await expect(photo).toBeFocused();
  const videos = page.locator(".reel-card video");
  await expect(videos).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    await videos.nth(i).evaluate(async (v: HTMLVideoElement) => {
      v.muted = true;
      await v.play();
    });
    await expect
      .poll(() =>
        videos.nth(i).evaluate((v: HTMLVideoElement) => v.currentTime),
      )
      .toBeGreaterThan(0);
    await videos.nth(i).evaluate((v: HTMLVideoElement) => v.pause());
  }
});
test("enquiry form validates, saves and gives an honest WhatsApp handoff", async ({
  page,
}) => {
  test.skip(
    isPages,
    "Node server enquiry coverage runs against the Node build.",
  );
  await page.goto(at("/trial?centre=kharadi&programme=beginner"));
  await page.getByRole("button", { name: "Request my free trial" }).click();
  await expect(
    page.getByText("Please enter your name (2–80 characters)."),
  ).toBeVisible();
  await expect(page.locator("#name")).toBeFocused();
  await page.locator("#name").fill("Website QA Player");
  await page.locator("#phone").fill(`9000${String(Date.now()).slice(-6)}`);
  await page.locator("#email").fill("website-qa@example.test");
  await page.locator("#consent").check();
  await page.getByRole("button", { name: "Request my free trial" }).click();
  await expect(
    page.getByRole("heading", { name: "One more step. Say hello." }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Send enquiry on WhatsApp" }),
  ).toHaveAttribute("href", /^https:\/\/wa.me\/919579957977/);
  await page.screenshot({ path: `${qa}/trial-success.png`, fullPage: true });
});
test("a service failure preserves the request and offers a retry", async ({
  page,
}) => {
  await page.goto(at("/trial"));
  test.skip(
    isPages,
    "Node server enquiry coverage runs against the Node build.",
  );
  await page.locator("#name").fill("Failure QA Player");
  await page.locator("#phone").fill("9000000999");
  await page.locator("#centre").selectOption("not-sure");
  await page.locator("#programme").selectOption("not-sure");
  await page.locator("#consent").check();
  await page.route("**/api/enquiries", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({
        error: "We couldn’t save your request. Please try again.",
      }),
    }),
  );
  await page.getByRole("button", { name: "Request my free trial" }).click();
  await expect(page.locator(".form-alert")).toContainText("Please try again.");
  await expect(page.locator("#name")).toHaveValue("Failure QA Player");
  await expect(
    page.getByRole("button", { name: "Request my free trial" }),
  ).toBeEnabled();
});
test("API rejects malformed requests, invalid phone, cross-origin writes and exposes no enquiry listing", async ({
  request,
}) => {
  test.skip(
    isPages,
    "Node server enquiry coverage runs against the Node build.",
  );
  expect((await request.get(at("/api/enquiries"))).status()).toBe(405);
  expect(
    (await request.post(at("/api/enquiries"), { data: {} })).status(),
  ).toBe(400);
  expect(
    (
      await request.post(at("/api/enquiries"), {
        headers: { Origin: "https://unrelated.example" },
        data: {},
      })
    ).status(),
  ).toBe(403);
  expect(
    (
      await request.post(at("/api/enquiries"), {
        headers: { "Content-Type": "text/plain" },
        data: "bad",
      })
    ).status(),
  ).toBe(415);
  const v = await request.post(at("/api/enquiries"), {
    data: {
      name: "QA Player",
      phone: "abc",
      centre: "kharadi",
      programme: "beginner",
      preference: "flexible",
      type: "trial",
      consent: true,
    },
  });
  expect(v.status()).toBe(400);
  expect((await v.json()).fields.phone).toBeTruthy();
});
test("responsive layouts, mobile menu, screenshots and media do not overflow", async ({
  page,
}) => {
  test.setTimeout(180000);
  const sizes = [
    [1440, 900],
    [768, 1024],
    [390, 844],
    [640, 900],
    [320, 812],
  ];
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await page.goto(at("/"));
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("heading", { level: 1 })).not.toHaveText(
      "Getting the court ready…",
    );
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      )
      .toBe(true);
    if (width < 981) {
      const menu = page.getByRole("button", { name: "Open navigation" });
      await menu.click();
      await expect(
        page.getByRole("navigation", { name: "Mobile navigation" }),
      ).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(menu).toBeFocused();
    }
    if ([1440, 768, 390].includes(width)) {
      await page.locator(".hero h1").waitFor();
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 700) {
          scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 60));
        }
        scrollTo({ top: 0, behavior: "instant" });
        await document.fonts.ready;
      });
      await page.screenshot({
        path: `${qa}/home-${width}x${height}.png`,
        fullPage: true,
      });
    }
    await page.goto(at("/trial"));
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      )
      .toBe(true);
    if (width === 390)
      await page.screenshot({
        path: `${qa}/trial-390x844.png`,
        fullPage: true,
      });
    await page.goto(at("/gallery"));
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      )
      .toBe(true);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
});
test("discovery, retired campaigns and unknown locations resolve correctly", async ({
  page,
  request,
}) => {
  expect((await request.get(at("/robots.txt"))).status()).toBe(200);
  expect((await request.get(at("/sitemap.xml"))).status()).toBe(200);
  expect(
    (await request.get(at("/opengraph-image.png"))).headers()["content-type"],
  ).toContain("image/png");
  await page.goto(at("/summer-camp"));
  if (isPages) {
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /\/programmes\/$/,
    );
  } else {
    await expect(page).toHaveURL(/\/programmes\/?$/);
  }
  await page.goto(at("/free-trial"));
  if (isPages) {
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /\/trial\/$/,
    );
  } else {
    await expect(page).toHaveURL(/\/trial\/?$/);
  }
  const missing = await page.goto(at("/centres/unknown"));
  expect(missing?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: /back on court/ }),
  ).toBeVisible();
});

test("Pages enquiries prepare complete WhatsApp messages without calling a server", async ({
  page,
}) => {
  test.skip(!isPages, "Only the static build uses WhatsApp-only forms.");
  const writes: string[] = [];
  page.on("request", (request) => {
    if (
      ["POST", "PUT", "PATCH", "DELETE"].includes(request.method()) ||
      new URL(request.url()).pathname.includes("/api/")
    ) {
      writes.push(`${request.method()} ${request.url()}`);
    }
  });
  for (const [route, type] of [
    ["/trial?centre=kharadi&programme=beginner", "trial"],
    ["/contact", "general"],
    ["/careers", "career"],
    ["/partnership", "partnership"],
  ]) {
    await page.goto(at(route));
    const submit = page.getByRole("button", {
      name: "Prepare WhatsApp enquiry",
    });
    await submit.click();
    await expect(page.locator("#name")).toBeFocused();
    if (type === "trial") {
      await expect(page.locator("#centre")).toHaveValue("kharadi");
      await expect(page.locator("#programme")).toHaveValue("beginner");
    }
    await page.locator("#name").fill("QA Player & Parent");
    await page.locator("#phone").fill("9000000999");
    await page.locator("#email").fill("pages-qa@example.test");
    await page.locator("#centre").selectOption("kharadi");
    await page.locator("#programme").selectOption("beginner");
    await page.locator("#preference").selectOption("weekend");
    await page
      .locator("#message")
      .fill("Can we visit? मराठी & badminton + fitness");
    await page.locator("#consent").check();
    await submit.click();
    const result = page.getByRole("status");
    await expect(result).toContainText(
      "This website has not saved or sent your enquiry.",
    );
    await expect(result).not.toContainText("Reference:");
    if (type === "trial") {
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await page.screenshot({
        path: `${qa}/whatsapp-enquiry.png`,
        fullPage: true,
      });
    }
    const link = page.getByRole("link", { name: "Send enquiry on WhatsApp" });
    const url = new URL((await link.getAttribute("href"))!);
    expect(url.origin + url.pathname).toBe("https://wa.me/919579957977");
    const message = url.searchParams.get("text")!;
    for (const text of [
      type,
      "QA Player & Parent",
      "9000000999",
      "pages-qa@example.test",
      "Arya Sports Hub",
      "Beginner",
      "Weekends",
      "मराठी & badminton + fitness",
    ]) {
      expect(message).toContain(text);
    }
    await page.getByRole("button", { name: "Make another enquiry" }).click();
    await expect(submit).toBeVisible();
  }
  expect(writes).toEqual([]);
});

test("Pages assets, links, privacy and search metadata use the deployment URL", async ({
  page,
  request,
}) => {
  test.skip(!isPages, "Pages export checks run under a repository subpath.");
  test.setTimeout(180000);
  const failures: string[] = [];
  page.on("response", (response) => {
    if (response.status() >= 400)
      failures.push(`${response.status()} ${response.url()}`);
  });
  const internalLinks = new Set<string>();
  const site = process.env.TEST_SITE_URL || "https://amarflybot.github.io/ssba";
  for (const route of routes) {
    await page.goto(at(route));
    await page.locator("img").evaluateAll((images) => {
      images.forEach((image) => {
        (image as HTMLImageElement).loading = "eager";
      });
    });
    await expect
      .poll(() =>
        page
          .locator("img")
          .evaluateAll((images) =>
            images.every(
              (image) =>
                (image as HTMLImageElement).complete &&
                (image as HTMLImageElement).naturalWidth > 0,
            ),
          ),
      )
      .toBe(true);
    await page.evaluate(() => document.fonts.ready);
    const expectedUrl = `${site}${route === "/" ? "/" : `${route}/`}`;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      expectedUrl,
    );
    const links = await page
      .locator('a[href^="/"]')
      .evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href")!),
      );
    for (const link of links) {
      expect(link).toMatch(new RegExp(`^${basePath}/`));
      internalLinks.add(link.split(/[?#]/)[0]);
    }
  }
  for (const link of internalLinks) {
    expect((await request.get(link)).status(), link).toBe(200);
  }
  for (const asset of [
    "/fonts/body.woff2",
    "/fonts/display.woff2",
    "/videos/ssba-training.mp4",
    "/videos/mugdha-introduction.mp4",
    "/videos/mugdha-coaching.mp4",
    "/opengraph-image.png",
  ]) {
    expect((await request.get(at(asset))).status(), asset).toBe(200);
  }
  const sitemap = await (await request.get(at("/sitemap.xml"))).text();
  expect(sitemap).toContain(`${site}/centres/kharadi/`);
  expect(sitemap).not.toMatch(/localhost|ssba\/ssba/);
  expect(await (await request.get(at("/robots.txt"))).text()).toContain(
    `${site}/sitemap.xml`,
  );
  await page.goto(at("/privacy"));
  await expect(page.locator("article")).toContainText(
    "This website does not save the form or send it by email.",
  );
  expect(failures).toEqual([]);
});
