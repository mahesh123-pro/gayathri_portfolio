import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const routes = [
  "/",
  "/about",
  "/experience",
  "/projects",
  "/projects/krishiunnati",
  "/projects/manakrishi",
  "/projects/prolance-network",
  "/contact",
  "/resume",
  "/privacy",
];
test("all routes render with unique metadata and no horizontal overflow", async ({ page }) => {
  const titles = new Set<string>();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    expect(await page.locator("h1").count(), route).toBe(1);
    const title = await page.title();
    expect(titles.has(title), `Duplicate title at ${route}`).toBe(false);
    titles.add(title);
    expect(await page.locator('meta[name="description"]').getAttribute("content")).toBeTruthy();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      route,
    ).toBe(true);
  }
  expect(errors).toEqual([]);
});
test("projects open their case studies and mark conceptual architecture", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("link", { name: "KrishiUnnati", exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/krishiunnati$/);
  await expect(page.getByRole("heading", { name: "KrishiUnnati." })).toBeVisible();
  await expect(page.getByText(/Conceptual architecture based on the listed stack/)).toBeVisible();
  await page.getByRole("button", { name: "AWS IoT Core", exact: true }).click();
  await expect(page.getByRole("button", { name: "AWS IoT Core", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});
test("theme persists and toolkit filters work", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByRole("button", { name: "Cloud", exact: true }).click();
  await expect(page.locator(".skill-group")).toHaveCount(1);
  await expect(page.locator(".skill-group")).toContainText("AWS IoT Core");
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.locator(".skill-group")).toHaveCount(8);
});
test("cloud diagram and experience lifecycle support keyboard selection", async ({ page }) => {
  await page.goto("/");
  const rds = page.getByRole("button", { name: "Amazon RDS", exact: true });
  await rds.focus();
  await page.keyboard.press("Enter");
  await expect(rds).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#cloud-node-detail")).toContainText("managed relational database");
  await page.goto("/experience");
  await page.getByRole("button", { name: "Maintenance", exact: true }).click();
  await expect(page.locator("#lifecycle-detail")).toContainText("production challenges");
});
test("contact provides real email fallback without simulated delivery", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("link", { name: "Write an email" })).toHaveAttribute(
    "href",
    /^mailto:gayathriadivi30@gmail.com/,
  );
  await expect(page.getByRole("form")).toHaveCount(0);
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
});
test("resume downloads as a PDF and can be opened", async ({ page, request }) => {
  await page.goto("/resume");
  const response = await request.get("/resume/gayathri-resume.pdf");
  expect(response.ok()).toBe(true);
  expect((await response.body()).subarray(0, 4).toString()).toBe("%PDF");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download PDF", exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("Adivi-Gayathri-Resume.pdf");
  await expect(page.getByRole("link", { name: "Open PDF", exact: true })).toHaveAttribute(
    "target",
    "_blank",
  );
});
test("keyboard skip link and mobile navigation work", async ({ page }, testInfo) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await expect(page.getByRole("dialog", { name: "Navigation" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open navigation" })).toBeFocused();
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Projects", exact: true })
      .click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(page.getByRole("dialog")).toHaveCount(0);
  }
});
test("pages pass automated WCAG checks in light and dark mode", async ({ page }) => {
  test.setTimeout(120000);
  for (const route of ["/", "/contact", "/projects/krishiunnati"]) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    for (const theme of ["light", "dark"]) {
      const isDark = await page.locator("html").evaluate((el) => el.classList.contains("dark"));
      if (isDark !== (theme === "dark"))
        await page.getByRole("button", { name: "Toggle color theme" }).click();
      await expect(page.locator("html")).toHaveClass(new RegExp(theme));
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"])
        .analyze();
      expect(
        results.violations.map((v) => ({
          route,
          theme,
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
      ).toEqual([]);
    }
  }
});
test("missing pages return a branded 404", async ({ page }) => {
  const response = await page.goto("/missing-page");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "This page took a different path." }),
  ).toBeVisible();
});
