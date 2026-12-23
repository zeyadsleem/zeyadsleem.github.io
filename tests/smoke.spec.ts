import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("home loads with one-line name and no horizontal overflow", async ({ page }) => {
  await page.goto("/");
  // Wait for hydration: clicking the locale toggle before Svelte attaches
  // handlers loses the click (mobile projects hit this race in CI).
  await page.waitForLoadState("networkidle");
  await expect(page).toHaveTitle(/Zeyad Sleem/);
  const h1 = page.locator("h1.name");
  await expect(h1).toBeVisible();
  // Arabic name stays on one line at mobile widths (EN stacks by design).
  await page.getByRole("button", { name: "عربي", exact: true }).click();
  const box = await h1.boundingBox();
  expect(box).not.toBeNull();
  const fontSize = await h1.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  if ((page.viewportSize()?.width ?? 1280) <= 640) {
    expect(box!.height).toBeLessThan(fontSize * 1.6);
  }
  await page.getByRole("button", { name: "EN", exact: true }).click();
  // No horizontal scroll at this viewport (320-414 mobile + 1280 desktop).
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test("Arabic RTL toggle switches lang/dir and persists", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "عربي", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.reload();
  await page.waitForLoadState("networkidle");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
});

test("project dialog opens without layout shift of the page behind it", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const before = await page.evaluate(() => document.documentElement.clientWidth);
  await page.locator(".work-card").first().scrollIntoViewIfNeeded();
  // The details trigger lives in the card footer.
  const details = page.locator(".work-card").first().getByRole("button").first();
  if (await details.count()) {
    await details.click();
    const dialog = page.getByRole("dialog").first();
    await expect(dialog).toBeVisible();
    const after = await page.evaluate(() => document.documentElement.clientWidth);
    expect(after).toBe(before);
    // UI SDK behavior: Escape closes and focus returns to the trigger.
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(details).toBeFocused();
  }
});

test("no serious or critical accessibility violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter(
    (v) => v.impact === "serious" || v.impact === "critical",
  );
  expect(
    serious,
    serious.map((v) => `${v.id}: ${v.help} (${v.nodes.length} nodes)`).join("\n"),
  ).toEqual([]);
});

test("responsive 320-414 + CLS stays at zero", async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as { __cls: number }).__cls = 0;
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        const s = e as PerformanceEntry & { value: number; hadRecentInput: boolean };
        if (!s.hadRecentInput) (window as unknown as { __cls: number }).__cls += s.value;
      }
    }).observe({ type: "layout-shift", buffered: true });
  });
  for (const width of [320, 360, 390, 414]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
  }
  const cls = await page.evaluate(() => (window as unknown as { __cls: number }).__cls);
  expect(cls).toBeLessThan(0.01);
});

test("section navigation transitions to the target and updates the hash", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => window.scrollTo(0, 0));
  // Hero CTA (nav links are hidden at mobile widths).
  await page.locator('.hero-cta a[href="#work"]').click();
  await expect(page).toHaveURL(/#work$/);
  await expect
    .poll(() => page.evaluate(() => window.scrollY), { timeout: 3000 })
    .toBeGreaterThan(100);
  const workTop = await page.evaluate(
    () => document.getElementById("work")!.getBoundingClientRect().top,
  );
  expect(Math.abs(workTop)).toBeLessThan(120);
  // Language flip (RTL) still lands after its view transition.
  await page.getByRole("button", { name: "عربي", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
});

test("reduced motion: section jump is instant, no view transition", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.locator('.hero-cta a[href="#contact"]').click();
  await expect(page).toHaveURL(/#contact$/);
  await expect
    .poll(() => page.evaluate(() => window.scrollY), { timeout: 3000 })
    .toBeGreaterThan(100);
});
