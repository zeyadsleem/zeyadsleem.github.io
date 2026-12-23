// Locale + theme state (single owner). Initial values come from the
// pre-paint script in app.html (saved choice > ?lang= > browser language);
// initPreferences() adopts them after mount, toggles persist them.
// Toggles run inside a fast view transition (see ui/page-transition.ts):
// theme = pure crossfade, locale = direction-aware slide as RTL/LTR flips.
import { tick } from "svelte";
import { PROFILE, type Locale } from "#lib/i18n/content.ts";
import { withPageTransition } from "#lib/ui/page-transition.ts";
import { seoTitle } from "./seo.ts";

export const prefs = $state<{ locale: Locale; theme: string; copied: boolean }>({
  locale: "en",
  theme: "dark",
  copied: false,
});

export function initPreferences() {
  prefs.theme = document.documentElement.getAttribute("data-theme") ?? "dark";
  prefs.locale = document.documentElement.lang === "ar" ? "ar" : "en";
}

export function toggleTheme() {
  void withPageTransition("theme", async () => {
    prefs.theme = prefs.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", prefs.theme);
    try {
      localStorage.setItem("zs_theme", prefs.theme);
    } catch {}
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", prefs.theme === "dark" ? "#060c18" : "#eceef1");
    await tick();
  });
}

export function setLocale(next: Locale) {
  if (prefs.locale === next && document.documentElement.lang === next) return;
  void withPageTransition("locale", async () => {
    prefs.locale = next;
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    document.title = seoTitle(next);
    try {
      localStorage.setItem("zs_locale", next);
    } catch {}
    await tick();
  });
}

export async function copyEmail() {
  try {
    await navigator.clipboard.writeText(PROFILE.email);
    prefs.copied = true;
    setTimeout(() => (prefs.copied = false), 2000);
  } catch {}
}
