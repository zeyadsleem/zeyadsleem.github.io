import { describe, expect, it } from "vite-plus/test";
import { CONTENT, PROFILE } from "./content.ts";

describe("portfolio content integrity", () => {
  it("provides complete English and Arabic case studies with matching IDs", () => {
    const enIds = CONTENT.en.featured.cases.map((c) => c.id);
    const arIds = CONTENT.ar.featured.cases.map((c) => c.id);
    expect(enIds).toEqual(arIds);
    expect(enIds.length).toBeGreaterThanOrEqual(4);
  });

  it("includes non-empty architecture details and valid external URLs", () => {
    for (const locale of ["en", "ar"] as const) {
      for (const study of CONTENT[locale].featured.cases) {
        expect(study.title.trim().length).toBeGreaterThan(0);
        expect(study.architecture.pipeline.length).toBeGreaterThanOrEqual(3);
        expect(study.architecture.decisions.length).toBeGreaterThanOrEqual(3);
        if (study.repoUrl) expect(study.repoUrl).toMatch(/^https:\/\//);
        if (study.liveUrl) expect(study.liveUrl).toMatch(/^https:\/\//);
      }
    }
  });

  it("has matching directory projects across locales", () => {
    const enNames = CONTENT.en.directory.projects.map((p) => p.name);
    const arNames = CONTENT.ar.directory.projects.map((p) => p.name);
    expect(enNames).toEqual(arNames);
    expect(enNames.length).toBeGreaterThanOrEqual(8);
  });

  it("defines valid profile contact links", () => {
    expect(PROFILE.email).toContain("@");
    expect(PROFILE.github).toBe("https://github.com/zeyadsleem");
  });
});
