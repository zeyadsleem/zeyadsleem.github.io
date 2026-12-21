import { describe, expect, it, vi } from "vite-plus/test";
import {
  buildPortfolioTools,
  findProject,
  PORTFOLIO_PROJECTS,
  registerPortfolioTools,
} from "./webmcp.ts";

describe("portfolio WebMCP catalog", () => {
  it("pins the canonical live URLs of the four featured projects", () => {
    expect(PORTFOLIO_PROJECTS.map((p) => [p.id, p.liveUrl])).toEqual([
      ["mawid", "https://mawid.zeyadsleem1.workers.dev"],
      ["wasl", "https://delivery.zeyadsleem1.workers.dev/login"],
      ["noor", "https://noor.zeyadsleem1.workers.dev"],
      ["beeking", "https://beeking-etman-website.pages.dev/"],
    ]);
    for (const p of PORTFOLIO_PROJECTS) {
      expect(p.repoUrl).toMatch(/^https:\/\/github\.com\/zeyadsleem\//);
    }
  });

  it("does not include the deferred game", () => {
    const blob = JSON.stringify(PORTFOLIO_PROJECTS).toLowerCase();
    expect(blob).not.toContain("rakna");
    expect(blob).not.toContain("ركنة");
  });

  it("finds projects by id, English name, Arabic name and alias", () => {
    expect(findProject("wasl")?.id).toBe("wasl");
    expect(findProject("وصل")?.id).toBe("wasl");
    expect(findProject("Delivery Platform")?.id).toBe("wasl");
    expect(findProject("موعد")?.id).toBe("mawid");
    expect(findProject("Noor")?.id).toBe("noor");
    expect(findProject("مملكة النحل")?.id).toBe("beeking");
    expect(findProject("nope")).toBeUndefined();
    expect(findProject("")).toBeUndefined();
  });
});

describe("portfolio WebMCP tools", () => {
  it("exposes the expected safe tool set with read-only hints on readers", () => {
    const tools = buildPortfolioTools();
    expect(tools.map((t) => t.name)).toEqual([
      "list_projects",
      "get_project",
      "navigate_to_section",
      "open_project_live",
      "open_project_code",
      "contact_info",
      "set_language",
      "set_theme",
    ]);
    const readOnly = tools.filter((t) => t.annotations?.readOnlyHint).map((t) => t.name);
    expect(readOnly).toEqual(["list_projects", "get_project", "contact_info"]);
    for (const tool of tools) {
      expect(tool.description.length).toBeGreaterThan(10);
      expect(tool.inputSchema).toBeTypeOf("object");
    }
  });

  it("list_projects and get_project return the catalog", async () => {
    const tools = buildPortfolioTools();
    const list = tools.find((t) => t.name === "list_projects")!;
    const listed = (await list.execute({}, { signal: new AbortController().signal })) as {
      projects: { id: string }[];
    };
    expect(listed.projects.map((p) => p.id)).toEqual(["mawid", "wasl", "noor", "beeking"]);

    const get = tools.find((t) => t.name === "get_project")!;
    const wasl = (await get.execute({ name: "وصل" }, { signal: new AbortController().signal })) as {
      liveUrl: string;
    };
    expect(wasl.liveUrl).toBe("https://delivery.zeyadsleem1.workers.dev/login");
    const missing = (await get.execute(
      { name: "zzz" },
      { signal: new AbortController().signal },
    )) as {
      error: string;
    };
    expect(missing.error).toContain("zzz");
  });

  it("registers every tool with an abort signal and unregisters on cleanup", () => {
    const registerTool = vi.fn();
    vi.stubGlobal("document", { modelContext: { registerTool } });
    try {
      const stop = registerPortfolioTools();
      expect(registerTool).toHaveBeenCalledTimes(8);
      const signal = registerTool.mock.calls[0][1].signal as AbortSignal;
      expect(signal.aborted).toBe(false);
      stop();
      expect(signal.aborted).toBe(true);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("no-ops without WebMCP support", () => {
    vi.stubGlobal("document", {});
    vi.stubGlobal("navigator", {});
    try {
      expect(() => registerPortfolioTools()()).not.toThrow();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
