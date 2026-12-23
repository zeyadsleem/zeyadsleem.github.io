import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
const OUT = new URL("../screenshots/galleries/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({
  proxy: process.env.https_proxy ? { server: process.env.https_proxy } : undefined,
});
/** @type {string[]} */
const results = [];
/** @param {import("@playwright/test").Page} page @param {string} app @param {string} name @param {string} device */
async function shot(page, app, name, device) {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.evaluate(() => document.fonts.ready).catch(() => {});
  await page.waitForTimeout(900);
  const file = `${OUT}${app}-${name}-${device}.png`;
  await page.screenshot({ path: file });
  results.push(file);
  console.log("OK", file, page.url());
}
/** @param {string} app @param {string} base @param {[string, string, number][]} pages @param {((page: import("@playwright/test").Page, base: string) => Promise<void>) | null} login */
async function run(app, base, pages, login) {
  for (const [device, vp] of /** @type {[string, { width: number, height: number }][]} */ ([
    ["desktop", { width: 1280, height: 800 }],
    ["mobile", { width: 390, height: 844 }],
  ])) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    for (const [name, path, needsLogin] of pages) {
      try {
        if (
          needsLogin &&
          login &&
          !page.url().includes("/dashboard") &&
          !page.url().includes("/admin")
        )
          await login(page, base);
        await page.goto(base + path, { waitUntil: "domcontentloaded", timeout: 45000 });
        await shot(page, app, name, device);
      } catch (e) {
        console.log(
          "FAIL",
          app,
          name,
          device,
          (e instanceof Error ? e.message : String(e)).slice(0, 160),
        );
      }
    }
    await ctx.close();
  }
}
/** @param {import("@playwright/test").Page} page @param {string} base */
const mawidLogin = async (page, base) => {
  await page.goto(base + "/login", { waitUntil: "domcontentloaded" });
  await page
    .locator("#email")
    .fill("demo@mawid.app")
    .catch(async () => {
      await page.locator("input[type=email]").first().fill("demo@mawid.app");
    });
  await page.locator("input[type=password]").first().fill("demo1234");
  await page.locator("button[type=submit]").first().click();
  await page.waitForURL(/dashboard/, { timeout: 20000 }).catch(() => {});
};
/** @param {import("@playwright/test").Page} page @param {string} base */
const noorLogin = async (page, base) => {
  await page.goto(base + "/login", { waitUntil: "domcontentloaded" });
  await page.locator("input[type=email]").first().fill("demo@noor.app");
  await page.locator("input[type=password]").first().fill("demo1234");
  await page.locator("button[type=submit]").first().click();
  await page.waitForTimeout(2500);
};
/** @param {import("@playwright/test").Page} page @param {string} base */
const waslLogin = async (page, base) => {
  await page.goto(base + "/login", { waitUntil: "domcontentloaded" });
  const demo = page.getByRole("button", { name: /بضغطة واحدة|تجريبي/ }).first();
  if (await demo.count()) await demo.click();
  else {
    await page.locator("input[type=email]").first().fill("dispatcher@wasl.delivery");
    await page.locator("input[type=password]").first().fill("Alnour2026!");
    await page.locator("button[type=submit]").first().click();
  }
  await page.waitForTimeout(3000);
};
/** @type {Record<string, [string, [string, string, number][], ((page: import("@playwright/test").Page, base: string) => Promise<void>) | null]>} */
const APPS = {
  mawid: [
    process.env.BASE ?? "",
    [
      ["home", "/", 0],
      ["booking", "/book/noor-clinic", 0],
      ["dashboard", "/dashboard", 1],
      ["appointments", "/dashboard/appointments", 1],
      ["clients", "/dashboard/clients", 1],
    ],
    mawidLogin,
  ],
  noor: [
    process.env.BASE ?? "",
    [
      ["home", "/", 0],
      ["pricing", "/pricing", 0],
      ["book", "/book", 0],
      ["plan", "/plan", 0],
      ["dashboard", "/dashboard", 1],
    ],
    noorLogin,
  ],
  wasl: [
    process.env.BASE ?? "",
    [
      ["login", "/login", 0],
      ["home", "/admin", 1],
      ["apps", "/admin/apps", 1],
      ["shipments", "/admin/shipments", 1],
      ["dispatch", "/admin/dispatch", 1],
    ],
    waslLogin,
  ],
  beeking: [
    process.env.BASE ?? "",
    [
      ["home", "/", 0],
      ["honey", "/honey", 0],
      ["vip", "/honey/vib", 0],
      ["tools", "/equipment", 0],
      ["cart", "/cart", 0],
    ],
    null,
  ],
};
const [base, pages, login] = APPS[process.argv[2]];
await run(process.argv[2], base, pages, login);
await browser.close();
console.log("TOTAL", results.length);
