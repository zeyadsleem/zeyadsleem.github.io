import { browser } from "$app/env";
import { CONTENT, type CaseStudy, type Locale } from "#lib/i18n/content.ts";

export type Theme = "dark" | "light";

class PreferencesState {
  locale = $state<Locale>("en");
  theme = $state<Theme>("dark");
  activeCaseId = $state<string | null>(null);
  paletteOpen = $state(false);
  toastMessage = $state<string | null>(null);
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  copy = $derived(CONTENT[this.locale]);
  activeCase = $derived<CaseStudy | null>(
    this.activeCaseId
      ? (this.copy.featured.cases.find((c) => c.id === this.activeCaseId) ?? null)
      : null,
  );

  init() {
    if (!browser) return;
    const docLang = document.documentElement.lang;
    if (docLang === "ar" || docLang === "en") {
      this.locale = docLang;
    }
    const docTheme = document.documentElement.getAttribute("data-theme");
    if (docTheme === "light" || docTheme === "dark") {
      this.theme = docTheme;
    }
  }

  setLocale(next: Locale) {
    this.locale = next;
    if (!browser) return;
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    localStorage.setItem("zs_locale", next);
  }

  toggleLocale() {
    this.setLocale(this.locale === "en" ? "ar" : "en");
  }

  setTheme(next: Theme) {
    this.theme = next;
    if (!browser) return;
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("zs_theme", next);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", next === "dark" ? "#090B0E" : "#F6F5F0");
    }
  }

  toggleTheme() {
    this.setTheme(this.theme === "dark" ? "light" : "dark");
  }

  openCase(id: string) {
    this.activeCaseId = id;
  }

  closeCase() {
    this.activeCaseId = null;
  }

  notify(message: string) {
    this.toastMessage = message;
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastMessage = null;
    }, 2600);
  }
}

export const prefs = new PreferencesState();
