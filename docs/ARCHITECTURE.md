# Portfolio architecture (lightweight static)

Layers, dependencies point one way only:

```text
src/lib/ui/            tokens + primitives (knows nobody)
  tokens.css           single source: both themes' design tokens
  tokens.test.ts       measured contrast gate, every text/surface pair >= 4.5:1
  ProjectDialog.svelte UI SDK (@ui-sdk/svelte 0.1.0-beta.26) dialog behavior
  SectionHead.svelte   shared section heading (was duplicated x3)
  bidi.ts              numeric-token isolation for Arabic text
src/lib/features/portfolio/
  copy.ts              all UI copy, AR + EN (single source)
  data.ts              4 featured projects + more work + capabilities
  preferences.svelte.ts locale/theme state, single owner, persisted
  components/          SiteNav, Hero, Work, Capabilities, About, Contact, Footer
src/routes/+page.svelte composition only
```

Rules kept: root `dir` + logical properties + bidi isolation (RTL/LTR),
local Fontsource fonts with critical-face preload, `data-sveltekit-preload-code="eager"`
for instant navigation, no duplicated sections/nav, arched portrait,
job-title positioning, exactly 4 featured projects, no game.

Refactor gate (2026-12-22): characterization first (11 unit + 10 e2e green
before), then 17 unit + 10 e2e green after (incl. axe, CLS, 320-414px,
dialog Escape/focus-return), svelte-check 0/0, vp check clean, dead CSS
pruned (1664 -> ~1130 lines in app.css), screenshots AR/EN x light/dark.
Deployed: Cloudflare Pages (zeyadsleem.pages.dev) + GitHub Pages
(zeyadsleem.github.io) via the deploy workflow (check+unit+e2e+build).

## Stack (essential-stack audit, 2026-12-23)

Lightweight static tier (no server, login, table or form), so the
production-only layers are justified exceptions, not gaps: no
Hono/oRPC/Drizzle/Better Auth (nothing to serve or protect) and no
TanStack Query/Table/Form/Virtual (no server state, table, form or long
list — adding them would be unused-dependency debt). Everything that
does apply is a ready library, actually imported (grep-verified):
SvelteKit + Svelte 5 + TypeScript, Tailwind v4 tokens, UI SDK
(@ui-sdk/svelte dialog; @ui-sdk/core is its transitive dep, not a
direct one), Lucide (@lucide/svelte: ArrowUpRight/ArrowRight/ArrowDown/
ArrowUp, Sun/Moon, Mail/Copy/Check, X — no glyph/hand-drawn icons),
svelte-meta-tags (MetaTags + JsonLd from features/portfolio/seo.ts:
title/description/canonical/hreflang AR-EN/OG profile 1200x630
self-hosted og-image.png/Twitter card/robots/JSON-LD
Person+WebSite+ProfilePage, Software Engineer presentation), Fontsource local fonts,
WebMCP safe tools, Vite+ (vp check/test/build), Playwright + axe e2e.
SEO files: static/robots.txt, static/sitemap.xml (hreflang + image
entries), static/manifest.webmanifest (192/512 icons, theme #060c18).
No Sentry (no manual-signup services in the default stack).
