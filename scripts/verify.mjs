/**
 * Browser verification harness for the portfolio.
 *
 * Drives a running production build through every required viewport and
 * exercises the interactive behaviour (theme toggle + persistence, mobile
 * navigation, contact form validation and submission), asserting on real DOM
 * state rather than eyeballing screenshots.
 *
 * Side effect: if RESEND_API_KEY is configured, the contact-form check sends
 * ONE REAL EMAIL to CONTACT_TO_EMAIL on every run.
 *
 * Optional dev tool — it is NOT part of the build and Playwright is not a
 * project dependency. To use it:
 *
 *   1. npm run build && npx next start -p 3100
 *   2. npm i -D playwright-core   (or point PLAYWRIGHT_CORE_PATH at an
 *      existing install)
 *   3. node scripts/verify.mjs
 *
 * Environment overrides:
 *   VERIFY_BASE_URL        default http://localhost:3100
 *   VERIFY_OUT_DIR         default <tmp>/portfolio-verify
 *   PLAYWRIGHT_CORE_PATH   path to a playwright-core install
 *   PLAYWRIGHT_CHROMIUM_PATH  path to a chrome/headless-shell executable
 */
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const path = require("path");
const fs = require("fs");
const os = require("os");

function resolvePlaywrightCore() {
  const candidates = [
    process.env.PLAYWRIGHT_CORE_PATH,
    "playwright-core",
    "playwright",
    path.join(process.cwd(), "node_modules", "playwright-core"),
    // DeepSeek Harness profile installs, in case it is used from an agent shell.
    path.join(os.homedir(), ".dsh", "profiles", "desktop", "node_modules", "playwright-core"),
    path.join(os.homedir(), ".dsh", "profiles", "default", "node_modules", "playwright-core"),
  ].filter(Boolean);

  const tried = [];
  for (const candidate of candidates) {
    try {
      return require(candidate);
    } catch (error) {
      tried.push(`  ${candidate} -> ${error.code ?? error.message}`);
    }
  }
  throw new Error(
    "Could not load playwright-core. Install it with `npm i -D playwright-core` " +
      "or set PLAYWRIGHT_CORE_PATH.\nTried:\n" +
      tried.join("\n"),
  );
}

const { chromium } = resolvePlaywrightCore();

const BASE = process.env.VERIFY_BASE_URL ?? "http://localhost:3100";
const OUT = process.env.VERIFY_OUT_DIR ?? path.join(os.tmpdir(), "portfolio-verify");
fs.mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  { name: "320-small-mobile", width: 320, height: 700 },
  { name: "375-mobile", width: 375, height: 812 },
  { name: "390-mobile", width: 390, height: 844 },
  { name: "430-mobile", width: 430, height: 932 },
  { name: "768-tablet", width: 768, height: 1024 },
  { name: "1024-small-desktop", width: 1024, height: 768 },
  { name: "1280-desktop", width: 1280, height: 900 },
  { name: "1536-desktop", width: 1536, height: 960 },
];

const results = [];
const pass = (n, d = "") => results.push(`PASS  ${n}${d ? " :: " + d : ""}`);
const fail = (n, d = "") => results.push(`FAIL  ${n}${d ? " :: " + d : ""}`);

/**
 * Locate a Chromium build managed by `npx playwright install`.
 * Returns undefined when none is found, which lets playwright-core fall back to
 * its own default resolution.
 */
function findChromium() {
  if (process.env.PLAYWRIGHT_CHROMIUM_PATH) {
    return process.env.PLAYWRIGHT_CHROMIUM_PATH;
  }

  const roots = [
    process.env.PLAYWRIGHT_BROWSERS_PATH,
    process.platform === "win32"
      ? path.join(os.homedir(), "AppData", "Local", "ms-playwright")
      : path.join(os.homedir(), ".cache", "ms-playwright"),
    "/ms-playwright",
  ].filter(Boolean);

  const rels =
    process.platform === "win32"
      ? ["chrome-win64/chrome.exe", "chrome-win/chrome.exe"]
      : process.platform === "darwin"
        ? [
            "chrome-mac/Chromium.app/Contents/MacOS/Chromium",
            "chrome-mac-arm64/Chromium.app/Contents/MacOS/Chromium",
          ]
        : ["chrome-linux/chrome", "chrome-linux64/chrome", "chrome-headless-shell-linux64/chrome-headless-shell"];

  for (const root of roots) {
    if (!fs.existsSync(root)) continue;
    const dirs = fs
      .readdirSync(root)
      .filter((d) => /^chromium(-headless-shell)?-\d+$/.test(d))
      .sort((a, b) => Number(b.split("-").pop()) - Number(a.split("-").pop()));
    for (const dir of dirs) {
      for (const rel of rels) {
        const exe = path.join(root, dir, rel);
        if (fs.existsSync(exe)) return exe;
      }
    }
  }
  return undefined;
}

async function main() {
  console.log(`Verifying ${BASE}\nScreenshots -> ${OUT}\n`);
  const browser = await chromium.launch({
    executablePath: findChromium(),
    args: ["--no-sandbox"],
  });

  /**
   * Navigate and wait until the page is actually usable.
   *
   * `networkidle` is not dependable here: a third-party challenge widget
   * (Cloudflare Turnstile) holds connections open, so the network never goes
   * idle and the wait simply times out. Wait for the DOM and a hydration
   * signal instead, then allow a brief settle.
   */
  const openPage = async (page, url) => {
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("#home", { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(500);
  };

  const reloadPage = async (page) => {
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForSelector("#home", { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(500);
  };

  // ---------------------------------------------------------------- viewports
  for (const vp of VIEWPORTS) {
    const t0 = Date.now();
    console.log(`--- ${vp.name} (${vp.width}x${vp.height}) ...`);
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on("console", (m) => {
      if (m.type() !== "error") return;
      // Cloudflare's Turnstile challenge runs in its own cross-origin frame and
      // logs its own styled debug lines and CSP notices there. Those messages
      // are not this application's errors and cannot be fixed from this code,
      // so they are excluded by source rather than by message text.
      const source = m.location()?.url ?? "";
      if (source.includes("challenges.cloudflare.com")) return;
      consoleErrors.push(m.text());
    });
    page.on("pageerror", (e) => consoleErrors.push("pageerror: " + e.message));

    await openPage(page, BASE);

    // Force lazy images below the fold to load, otherwise they are still
    // `complete === false` and a silently broken image would look fine.
    // Smooth scrolling must be turned off first: otherwise `scrollTo` animates,
    // the viewport never reaches the lower sections and nothing lazy loads.
    await page.evaluate(() => {
      document.documentElement.style.scrollBehavior = "auto";
    });
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 300) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
      window.scrollTo(0, 0);
    });
    await page
      .waitForFunction(
        () => Array.from(document.images).every((img) => img.complete),
        null,
        { timeout: 20000 },
      )
      .catch(() => {});

    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      h1: Array.from(document.querySelectorAll("h1")).map((n) => n.textContent.trim()),
      h2Count: document.querySelectorAll("h2").length,
      imgTotal: document.querySelectorAll("img").length,
      imgBroken: Array.from(document.querySelectorAll("img"))
        .filter((i) => i.naturalWidth === 0)
        .map((i) => i.getAttribute("src")),
      imgNotComplete: Array.from(document.querySelectorAll("img")).filter(
        (i) => !i.complete,
      ).length,
    }));

    // Horizontal overflow
    if (metrics.scrollWidth <= metrics.clientWidth + 1) {
      pass(`no horizontal overflow @${vp.name}`, `${metrics.scrollWidth}px`);
    } else {
      fail(
        `no horizontal overflow @${vp.name}`,
        `scrollWidth ${metrics.scrollWidth} > clientWidth ${metrics.clientWidth}`,
      );
    }

    if (metrics.h1.length === 1) pass(`single h1 @${vp.name}`, metrics.h1[0]);
    else fail(`single h1 @${vp.name}`, JSON.stringify(metrics.h1));

    if (metrics.imgBroken.length === 0)
      pass(`all ${metrics.imgTotal} images render @${vp.name}`);
    else fail(`broken images @${vp.name}`, metrics.imgBroken.join(", "));

    if (metrics.imgNotComplete === 0)
      pass(`no images stuck loading @${vp.name}`);
    else
      fail(`images never finished loading @${vp.name}`, String(metrics.imgNotComplete));

    if (consoleErrors.length === 0) pass(`no console errors @${vp.name}`);
    else fail(`console errors @${vp.name}`, consoleErrors.slice(0, 3).join(" | "));

    await page.screenshot({
      path: path.join(OUT, `viewport-${vp.name}.png`),
      fullPage: true,
    });

    // Narrow widths: the mobile menu must be reachable and work.
    if (vp.width < 1024) {
      const trigger = page.locator('button[aria-controls="mobile-navigation"]');
      if (await trigger.isVisible()) {
        await trigger.click();
        const panelVisible = await page
          .locator("#mobile-navigation")
          .isVisible();
        if (panelVisible) pass(`mobile menu opens @${vp.name}`);
        else fail(`mobile menu opens @${vp.name}`);

        // Escape must close it and return focus to the trigger.
        await page.keyboard.press("Escape");
        const closedAfterEsc = !(await page
          .locator("#mobile-navigation")
          .isVisible());
        if (closedAfterEsc) pass(`mobile menu closes on Escape @${vp.name}`);
        else fail(`mobile menu closes on Escape @${vp.name}`);

        // Activating a link closes the panel.
        await trigger.click();
        await page.locator('#mobile-navigation a[href="#skills"]').click();
        await page.waitForTimeout(600);
        const closedAfterNav = !(await page
          .locator("#mobile-navigation")
          .isVisible());
        if (closedAfterNav)
          pass(`mobile menu closes after navigation @${vp.name}`);
        else fail(`mobile menu closes after navigation @${vp.name}`);
      } else {
        fail(`mobile menu trigger visible @${vp.name}`);
      }
    } else {
      const desktopNavVisible = await page
        .locator('nav[aria-label="Primary"]')
        .isVisible();
      if (desktopNavVisible) pass(`desktop nav visible @${vp.name}`);
      else fail(`desktop nav visible @${vp.name}`);
    }

    await context.close();
    console.log(`--- ${vp.name} done in ${Date.now() - t0}ms`);
  }

  // ------------------------------------------------- anchors / section order
  {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 900 },
    });
    const page = await context.newPage();
    await openPage(page, BASE);

    const report = await page.evaluate(() => {
      const inPage = Array.from(document.querySelectorAll('a[href^="#"]'));
      const broken = inPage
        .map((a) => a.getAttribute("href"))
        .filter((h) => h && h !== "#" && !document.querySelector(h));
      const ids = Array.from(document.querySelectorAll("section[id]")).map(
        (s) => s.id,
      );
      const external = Array.from(
        document.querySelectorAll('a[href^="http"]'),
      ).map((a) => ({
        href: a.getAttribute("href"),
        rel: a.getAttribute("rel"),
        target: a.getAttribute("target"),
      }));
      const emptyHref = Array.from(document.querySelectorAll("a")).filter(
        (a) => !a.getAttribute("href") || a.getAttribute("href") === "#",
      ).length;
      return { broken, ids, external, emptyHref };
    });

    if (report.broken.length === 0) pass("all in-page anchors resolve");
    else fail("broken in-page anchors", report.broken.join(", "));

    const expected = [
      "home",
      "highlights",
      "about",
      "skills",
      "projects",
      "experience",
      "testimonials",
      "contact",
    ];
    if (JSON.stringify(report.ids) === JSON.stringify(expected))
      pass("8 sections in required order", report.ids.join(" > "));
    else fail("section order", JSON.stringify(report.ids));

    if (report.emptyHref === 0) pass('no placeholder href="#" links');
    else fail("placeholder links present", String(report.emptyHref));

    const unsafe = report.external.filter(
      (l) => l.target === "_blank" && !(l.rel || "").includes("noopener"),
    );
    if (unsafe.length === 0)
      pass(`${report.external.length} external links use rel=noopener`);
    else fail("external links missing noopener", JSON.stringify(unsafe));

    // -------------------------------------------------------- theme behaviour
    const themeBefore = await page.getAttribute("html", "data-theme");
    await page.locator("button[aria-label*='theme']").click();
    const themeAfter = await page.getAttribute("html", "data-theme");
    if (themeBefore !== themeAfter)
      pass("theme toggle switches theme", `${themeBefore} -> ${themeAfter}`);
    else fail("theme toggle switches theme", `stayed ${themeAfter}`);

    const stored = await page.evaluate(() =>
      window.localStorage.getItem("theme"),
    );
    if (stored === themeAfter)
      pass("theme choice persisted to localStorage", stored);
    else fail("theme persisted", `stored=${stored} attr=${themeAfter}`);

    await reloadPage(page);
    const themeAfterReload = await page.getAttribute("html", "data-theme");
    if (themeAfterReload === themeAfter)
      pass("theme survives reload (no flash of wrong theme)");
    else
      fail(
        "theme survives reload",
        `expected ${themeAfter}, got ${themeAfterReload}`,
      );

    await page.screenshot({
      path: path.join(OUT, "theme-dark-desktop.png"),
      fullPage: true,
    });

    // Reset to light for the remaining checks.
    await page.evaluate(() => window.localStorage.setItem("theme", "light"));
    await reloadPage(page);

    // ------------------------------------------------------------ wait, a11y
    // Skip link must be the first focusable element.
    await page.keyboard.press("Tab");
    const firstFocus = await page.evaluate(() => {
      const el = document.activeElement;
      return { tag: el?.tagName, text: el?.textContent?.trim() };
    });
    if (firstFocus.text === "Skip to content")
      pass("skip link is first focus target");
    else fail("skip link first focus", JSON.stringify(firstFocus));

    // Keyboard reachability of the theme toggle.
    const toggleAriaLabel = await page.getAttribute(
      "button[aria-label*='theme']",
      "aria-label",
    );
    if (toggleAriaLabel)
      pass("theme toggle has accessible name", toggleAriaLabel);
    else fail("theme toggle accessible name");

    const labelled = await page.evaluate(() => {
      const fields = Array.from(
        document.querySelectorAll("form input:not([type=hidden]), form textarea"),
      );
      return fields.map((f) => ({
        name: f.getAttribute("name"),
        hasLabel:
          !!document.querySelector(`label[for="${f.id}"]`) ||
          !!f.getAttribute("aria-label") ||
          !!f.getAttribute("aria-labelledby"),
      }));
    });
    const unlabelled = labelled.filter((f) => !f.hasLabel);
    if (unlabelled.length === 0)
      pass(`all ${labelled.length} form controls labelled`);
    else fail("unlabelled form controls", JSON.stringify(unlabelled));

    // ------------------------------------------------------- contact form flow
    await page.locator("#contact button[type=submit]").scrollIntoViewIfNeeded();
    await page.locator("#contact button[type=submit]").click();
    await page.waitForTimeout(400);

    const invalidCount = await page
      .locator('#contact [aria-invalid="true"]')
      .count();
    const validationText = await page
      .locator('#contact [role="status"]')
      .innerText();
    if (invalidCount === 3 && /correct the highlighted/i.test(validationText)) {
      pass("empty submit blocked by validation", `${invalidCount} fields flagged`);
    } else {
      fail(
        "empty submit validation",
        `invalid=${invalidCount} status="${validationText}"`,
      );
    }

    // Focus should move to the first invalid control.
    const focusedName = await page.evaluate(
      () => document.activeElement?.getAttribute("name") ?? null,
    );
    if (focusedName === "name") pass("focus moved to first invalid field");
    else fail("focus moved to first invalid field", String(focusedName));

    // Valid submission. The endpoint either delivers (a mail provider is
    // configured), reports the honest not-configured fallback, or — when
    // Cloudflare Turnstile is enabled — rejects the tokenless automated
    // submission. The outcome is judged against the real HTTP status, so a
    // message claiming success while the API returned anything other than 200
    // can never pass.
    //
    // NOTE: with RESEND_API_KEY set and Turnstile disabled this sends ONE REAL
    // EMAIL per run. With Turnstile enabled the request is rejected instead.
    const apiResults = [];
    page.on("response", async (response) => {
      if (!response.url().includes("/api/contact")) return;
      let body = "";
      try {
        body = await response.text();
      } catch {
        // Body unavailable; the status alone is still meaningful.
      }
      apiResults.push({ status: response.status(), body });
    });

    await page.fill('#contact input[name="name"]', "Verification Bot");
    await page.fill('#contact input[name="email"]', "verify@example.com");
    await page.fill(
      '#contact textarea[name="message"]',
      "This is an automated verification message checking the contact endpoint.",
    );
    await page.locator("#contact button[type=submit]").click();
    await page.waitForTimeout(4000);

    const afterSubmitText = await page
      .locator('#contact [role="status"]')
      .innerText();
    const last = apiResults.at(-1);
    const apiStatus = last?.status;
    const captchaRejected = last?.body?.includes("captcha_failed") ?? false;
    const captchaBlockedClientSide = /complete the verification/i.test(
      afterSubmitText,
    );
    const claimedSent = /thanks/i.test(afterSubmitText);
    const reportedFallback =
      /can't send messages yet|email raselbepari88@gmail.com/i.test(
        afterSubmitText,
      );
    const shown = afterSubmitText.replace(/\s+/g, " ").slice(0, 90);

    if (apiStatus === 200 && claimedSent) {
      pass("valid submission delivered by the configured provider", "API 200");
    } else if (captchaBlockedClientSide) {
      // Turnstile is enabled and no token was obtained, so the form refuses
      // to send at all — which is the intended behaviour for a bot.
      pass(
        "bot verification enforced (form blocks until the check passes)",
        "no request sent",
      );
    } else if (apiStatus === 400 && captchaRejected) {
      // Tokens are only verified server-side when Turnstile is configured.
      pass(
        "bot verification enforced (tokenless submission rejected)",
        "API 400 captcha_failed",
      );
    } else if (apiStatus === 503 && reportedFallback) {
      pass("form reports not-configured honestly (no false success)", "API 503");
    } else if (apiStatus === 502) {
      fail("provider rejected the send", `API 502 :: ${shown}`);
    } else {
      fail(
        "submission outcome inconsistent with the API status",
        `API ${apiStatus} :: ${shown}`,
      );
    }

    await context.close();
  }

  await browser.close();

  console.log(results.join("\n"));
  const failures = results.filter((r) => r.startsWith("FAIL"));
  console.log(
    `\n==== ${results.filter((r) => r.startsWith("PASS")).length} passed, ${failures.length} failed ====`,
  );
  console.log("screenshots in " + OUT);
  process.exitCode = failures.length === 0 ? 0 : 1;
}

main().catch((error) => {
  console.error("HARNESS ERROR:", error);
  process.exitCode = 2;
});
