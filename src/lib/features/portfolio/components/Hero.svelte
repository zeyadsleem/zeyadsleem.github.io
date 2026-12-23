<script lang="ts">
  import { ArrowDown, ArrowRight } from "@lucide/svelte";
  import { HERO_BG, PORTRAIT_IMG } from "#lib/assets/images.ts";
  import { COPY } from "../copy.ts";
  import { prefs } from "../preferences.svelte.ts";

  const t = $derived(COPY[prefs.locale]);
</script>

<div class="hero" id="top">
  <img class="hero-bg" src={HERO_BG} alt="" aria-hidden="true" fetchpriority="high" />
  <div class="hero-shade"></div>
  <div class="hero-grid">
    <div>
      <div class="hero-meta mono anim d1">
        <span><span class="dot">●</span> {t.avail}</span>
      </div>
      <h1 class="name display anim d2">{t.name1}<span class="thin">{t.name2}</span></h1>
      <p class="hero-title anim d3">{t.title} <em>{t.titleEm}</em></p>
      <div class="hero-cta anim d5">
        <a class="btn btn-solid magnetic" href="#contact"
          >{t.cta1}<ArrowRight class="ext-arrow" size={18} aria-hidden="true" /></a
        >
        <a class="btn btn-ghost magnetic" href="#work"
          >{t.cta2}<ArrowDown size={18} aria-hidden="true" /></a
        >
      </div>
    </div>
    <div class="portrait-col">
      <div class="portrait-frame-wrap">
        <div class="portrait-frame">
          <img
            class="portrait"
            src={PORTRAIT_IMG}
            alt={t.portraitAlt}
            width="1000"
            height="1000"
            fetchpriority="high"
          />
        </div>
      </div>
    </div>
  </div>
</div>
