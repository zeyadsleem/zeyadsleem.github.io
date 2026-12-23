import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { withPageTransition } from "./page-transition.ts";

function stubBrowser({
  reducedMotion = false,
  hidden = false,
  withApi = true,
}: { reducedMotion?: boolean; hidden?: boolean; withApi?: boolean } = {}) {
  const startViewTransition = vi.fn((options: { update: () => Promise<void>; types: string[] }) => {
    const done = Promise.resolve().then(() => options.update());
    return { updateCallbackDone: done, finished: done, types: options.types };
  });
  vi.stubGlobal("window", {
    matchMedia: (query: string) => ({ matches: reducedMotion && query.includes("reduced-motion") }),
  });
  vi.stubGlobal("document", {
    hidden,
    ...(withApi ? { startViewTransition } : {}),
  });
  return startViewTransition;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("withPageTransition", () => {
  it("runs the update inside a typed view transition", async () => {
    const start = stubBrowser();
    const update = vi.fn();
    await expect(withPageTransition("locale", update)).resolves.toBe(true);
    expect(start).toHaveBeenCalledWith(expect.objectContaining({ types: ["locale"] }));
    expect(update).toHaveBeenCalledTimes(1);
  });

  it("applies instantly under prefers-reduced-motion", async () => {
    const start = stubBrowser({ reducedMotion: true });
    const update = vi.fn();
    await expect(withPageTransition("section", update)).resolves.toBe(false);
    expect(start).not.toHaveBeenCalled();
    expect(update).toHaveBeenCalledTimes(1);
  });

  it("applies instantly without the API or while hidden", async () => {
    const update = vi.fn();
    stubBrowser({ withApi: false });
    await expect(withPageTransition("theme", update)).resolves.toBe(false);
    stubBrowser({ hidden: true });
    await expect(withPageTransition("theme", update)).resolves.toBe(false);
    expect(update).toHaveBeenCalledTimes(2);
  });
});
