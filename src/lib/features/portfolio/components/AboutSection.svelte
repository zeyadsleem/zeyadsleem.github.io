<script lang="ts">
  import { STUDIO_BG } from "#lib/assets/images.ts";
  import { nums } from "#lib/ui/bidi.ts";
  import { COPY } from "../copy.ts";
  import { SKILLS } from "../data.ts";
  import { prefs } from "../preferences.svelte.ts";

  const t = $derived(COPY[prefs.locale]);
</script>

<section id="about" class="about">
  <img class="about-bg" src={STUDIO_BG} alt="" aria-hidden="true" loading="lazy" decoding="async" />
  <div class="about-shade"></div>
  <div class="wrap about-grid">
    <div data-reveal>
      <div class="mono eyebrow">{@html nums(t.aboutEyebrow)}</div>
      <h2 class="display">{t.aboutH1}<br />{t.aboutH2}</h2>
      <p>{t.aboutP1}</p>
      <h3 class="skills-h">{t.skillsH}</h3>
      <ul class="skill-chips" dir="ltr">
        {#each SKILLS as skill (skill)}<li>{skill}</li>{/each}
      </ul>
    </div>
  </div>
</section>
