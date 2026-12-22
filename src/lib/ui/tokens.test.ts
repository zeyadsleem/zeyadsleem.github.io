import { readFileSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";
import { nums } from "./bidi.ts";

// Measured contrast gate: every text token on every surface token,
// both themes, must stay >= 4.5:1 (WCAG AA normal text).
const css = readFileSync(new URL("./tokens.css", import.meta.url), "utf8");

function themeTokens(selector: string): Record<string, string> {
  const block = css.slice(css.indexOf(selector));
  const body = block.slice(block.indexOf("{"), block.indexOf("}"));
  return Object.fromEntries(
    [...body.matchAll(/(--[\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]),
  );
}

function luminance(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lin = c.map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function ratio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe("design tokens contrast", () => {
  for (const [name, selector] of [
    ["dark", 'html[data-theme="dark"]'],
    ["light", 'html[data-theme="light"]'],
  ] as const) {
    it(`${name}: text tokens pass AA on all surfaces`, () => {
      const t = themeTokens(selector);
      for (const fg of ["--ink", "--muted", "--faint", "--accent"]) {
        for (const bg of ["--bg", "--bg2", "--panel"]) {
          expect(ratio(t[fg], t[bg]), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
        }
      }
      expect(ratio(t["--accent-ink"], t["--accent"])).toBeGreaterThanOrEqual(4.5);
    });
  }
});

describe("bidi number isolation", () => {
  it("wraps numeric tokens and escapes html", () => {
    expect(nums("192 منتجًا")).toContain('<bdi class="num">192</bdi>');
    expect(nums("50–100+ shops")).toContain('<bdi class="num">50–100+</bdi>');
    expect(nums("<b>75/75</b>")).not.toContain("<b>");
  });
});
