import { describe, expect, it } from "vite-plus/test";
import { jsonLd, OG_IMAGE, seoMeta, SITE_URL } from "./seo.ts";

describe("seo meta (svelte-meta-tags props)", () => {
  it("keeps Software Engineer presentation in both locales", () => {
    for (const locale of ["en", "ar"] as const) {
      const meta = seoMeta(locale);
      expect(meta.title).not.toContain("FDE");
      expect(meta.description).not.toContain("FDE");
      expect(meta.openGraph?.title).toBe(meta.title);
      expect(meta.twitter?.title).toBe(meta.title);
    }
  });

  it("canonical, hreflang and robots point at the live domain", () => {
    const meta = seoMeta("en");
    expect(meta.canonical).toBe(SITE_URL);
    expect(meta.robots).toContain("index");
    expect(meta.languageAlternates?.map((a) => a.hrefLang)).toEqual(["en", "ar", "x-default"]);
    expect(meta.languageAlternates?.[1].href).toBe(`${SITE_URL}?lang=ar`);
  });

  it("OG/Twitter image is self-hosted 1200x630 with alt text", () => {
    for (const locale of ["en", "ar"] as const) {
      const meta = seoMeta(locale);
      const img = meta.openGraph?.images?.[0];
      expect(img?.url).toBe(OG_IMAGE);
      expect(img?.width).toBe(1200);
      expect(img?.height).toBe(630);
      expect(img?.alt?.length).toBeGreaterThan(10);
      expect(meta.twitter?.image).toBe(OG_IMAGE);
      expect(meta.twitter?.cardType).toBe("summary_large_image");
      expect(meta.openGraph?.locale).toBe(locale === "ar" ? "ar_EG" : "en_US");
    }
  });

  it("JSON-LD graph is Person + WebSite + ProfilePage with Software Engineer job title", () => {
    const types = jsonLd["@graph"].map((n) => n["@type"]);
    expect(types).toEqual(["Person", "WebSite", "ProfilePage"]);
    const person = jsonLd["@graph"][0] as { jobTitle: string; sameAs: string[] };
    expect(person.jobTitle).toBe("Software Engineer");
    expect(person.sameAs).toContain("https://github.com/zeyadsleem");
    expect(person.sameAs).toContain("https://nafezly.com/u/zeyadsleem");
    expect(person.sameAs).toContain("https://mostaql.com/u/zeyadsleem");
  });
});
