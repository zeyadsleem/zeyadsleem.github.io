import { describe, expect, it } from "vite-plus/test";
import { COPY } from "./copy.ts";
import { CAPABILITIES, MORE_WORK, PROJECTS, SKILLS } from "./data.ts";

describe("portfolio feature data", () => {
  it("keeps exactly the 4 featured projects, no game", () => {
    expect(PROJECTS.map((p) => p.id)).toEqual(["mawid", "wasl", "noor", "beeking"]);
    const blob = JSON.stringify({ PROJECTS, MORE_WORK, COPY }).toLowerCase();
    expect(blob).not.toContain("rakna");
    expect(blob).not.toContain("ركنة");
  });

  it("every project has live + repo links and both locales", () => {
    for (const p of PROJECTS) {
      expect(p.live).toMatch(/^https:\/\//);
      expect(p.repo).toMatch(/^https:\/\/github\.com\/zeyadsleem\//);
      for (const locale of ["en", "ar"] as const) {
        expect(p.name[locale].trim().length).toBeGreaterThan(0);
        expect(p.problem[locale].trim().length).toBeGreaterThan(0);
        expect(p.built[locale].trim().length).toBeGreaterThan(0);
        expect(p.result[locale].trim().length).toBeGreaterThan(0);
      }
    }
    expect(CAPABILITIES).toHaveLength(4);
    expect(SKILLS).toContain("SvelteKit");
    expect(SKILLS).toContain("Expo");
    expect(COPY.en.title).not.toContain("FDE");
    expect(COPY.ar.service).toContain("$150");
  });

  it("positioning is job-title/outcomes in both locales", () => {
    expect(COPY.en.title).toContain("Software Engineer");
    expect(COPY.ar.title).toContain("مهندس برمجيات");
    expect(Object.keys(COPY.en).sort()).toEqual(Object.keys(COPY.ar).sort());
  });
});
