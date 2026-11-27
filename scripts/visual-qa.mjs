import fs from "node:fs/promises";
import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
});
await page.emulateMedia({ reducedMotion: "reduce" });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await fs.mkdir("qa/screenshots", { recursive: true });
await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
console.log("HOME_HTTP_OK", await page.title());
await page.screenshot({ path: "qa/screenshots/home-desktop.png", fullPage: true });
await page.screenshot({ path: "qa/screenshots/hero-desktop.png" });
console.log(
  "PORTRAIT_LOADED",
  await page
    .locator("main img")
    .first()
    .evaluate((img) => img.complete && img.naturalWidth > 0),
);
await page.getByRole("button", { name: "Toggle color theme" }).click();
await page.screenshot({ path: "qa/screenshots/home-dark.png" });
await page.getByRole("button", { name: "Toggle color theme" }).click();
for (const width of [320, 390, 768]) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
  console.log(
    "VIEWPORT",
    width,
    "OVERFLOW",
    await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
  );
  await page.screenshot({ path: `qa/screenshots/home-${width}.png`, fullPage: true });
}
await page.setViewportSize({ width: 1440, height: 1000 });
for (const route of ["projects", "projects/krishiunnati", "contact", "resume"]) {
  await page.goto("http://127.0.0.1:3000/" + route, { waitUntil: "networkidle" });
  await page.screenshot({
    path: `qa/screenshots/${route.replaceAll("/", "-")}.png`,
    fullPage: true,
  });
}
console.log("BROWSER_ERRORS", JSON.stringify(errors));
await browser.close();
try {
  const response = await fetch("https://www.krishiunnati.com", {
    signal: AbortSignal.timeout(10000),
  });
  console.log("KRISHI_URL", response.status, response.url);
} catch (e) {
  console.log("KRISHI_URL_UNVERIFIED", e.message);
}
