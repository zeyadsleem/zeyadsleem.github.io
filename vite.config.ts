import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { visualizer } from "rollup-plugin-visualizer";
import { defineConfig } from "vite-plus";

// SvelteKit 3 + Vite+ (Vite 8 / Rolldown / Vitest / Oxlint / Oxfmt unified
// under `vp`). Kit configuration lives in the Vite plugin; svelte.config.js
// is kept as an empty stub only because the GitHub snapshot push cannot
// delete files.
export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      adapter: adapter({
        pages: "build",
        assets: "build",
        fallback: undefined,
        precompress: false,
        strict: true,
      }),
      preprocess: vitePreprocess(),
      paths: {
        // User site (zeyadsleem.github.io) and the Cloudflare Pages
        // project (zeyadsleem.pages.dev) are both served from the root:
        // no base path. Ignoring BASE_PATH on purpose — the deploy
        // workflow's conditional always evaluated to
        // /zeyadsleem.github.io ('' is falsy in GitHub expressions),
        // which broke absolute asset URLs such as the font preloads.
        base: "",
      },
    }),
    // Bundle analysis is opt-in (`pnpm analyze`) so normal builds and
    // deploys never ship or depend on the report.
    ...(process.env.ANALYZE
      ? [
          visualizer({
            filename: "bundle-stats.html",
            template: "treemap",
            gzipSize: true,
            brotliSize: true,
          }),
        ]
      : []),
  ],
  test: {
    include: ["src/**/*.{test,spec}.{js,ts}"],
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    ignorePatterns: [
      "build/**",
      ".svelte-kit/**",
      "src/lib/assets/images.ts",
      "canva-work/**",
      "screenshots/**",
    ],
  },
  fmt: {
    ignorePatterns: [
      "build/**",
      ".svelte-kit/**",
      "src/lib/assets/images.ts",
      "pnpm-lock.yaml",
      "canva-work/**",
      "screenshots/**",
    ],
  },
  staged: {
    "*": "vp check --fix",
  },
});
