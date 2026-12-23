<script lang="ts">
  import { Moon, Sun } from "@lucide/svelte";
  import { COPY } from "../copy.ts";
  import { prefs, setLocale, toggleTheme } from "../preferences.svelte.ts";

  const t = $derived(COPY[prefs.locale]);
</script>

<a href="#main" class="skip-link">{t.skip}</a>
<header class="nav">
  <div class="wrap nav-in">
    <a class="brand" href="#top">{t.brand}<span>.</span></a>
    <nav class="nav-links" aria-label={t.primary}>
      <a href="#work">{t.navWork}</a><a href="#capabilities">{t.navCap}</a><a href="#about"
        >{t.navAbout}</a
      ><a href="#contact">{t.navContact}</a>
      <span class="lang-pill" role="group" aria-label="Language / اللغة"
        ><button
          class={{ active: prefs.locale === "ar" }}
          onclick={() => setLocale("ar")}
          aria-pressed={prefs.locale === "ar"}>عربي</button
        ><button
          class={{ active: prefs.locale === "en" }}
          onclick={() => setLocale("en")}
          aria-pressed={prefs.locale === "en"}>EN</button
        ></span
      >
      <button class="theme-btn" onclick={toggleTheme}>
        {#if prefs.theme === "dark"}<Sun size={16} aria-hidden="true" />{t.light}{:else}<Moon
            size={16}
            aria-hidden="true"
          />{t.dark}{/if}
      </button>
    </nav>
  </div>
</header>
