// Locale + theme state (single owner). Initial values come from the
// pre-paint script in app.html (saved choice > ?lang= > browser language);
// initPreferences() adopts them after mount, toggles persist them.
import { PROFILE, type Locale } from "#lib/i18n/content.ts";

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
  prefs.theme = prefs.theme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", prefs.theme);
  try {
    localStorage.setItem("zs_theme", prefs.theme);
  } catch {}
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", prefs.theme === "dark" ? "#060c18" : "#eceef1");
}

export function setLocale(next: Locale) {
  prefs.locale = next;
  document.documentElement.lang = next;
  document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  document.title = next === "ar" ? "زياد سليم — مهندس برمجيات" : "Zeyad Sleem — Software Engineer";
  try {
    localStorage.setItem("zs_locale", next);
  } catch {}
}

export async function copyEmail() {
  try {
    await navigator.clipboard.writeText(PROFILE.email);
    prefs.copied = true;
    setTimeout(() => (prefs.copied = false), 2000);
  } catch {}
}
