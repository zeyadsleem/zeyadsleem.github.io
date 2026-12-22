<script lang="ts">
  import SectionHead from "#lib/ui/SectionHead.svelte";
  import { COPY } from "../copy.ts";
  import { CAPABILITIES } from "../data.ts";
  import { prefs } from "../preferences.svelte.ts";

  const t = $derived(COPY[prefs.locale]);
  const locale = $derived(prefs.locale);
</script>

<section id="capabilities" style="background:var(--bg2)">
  <div class="wrap">
    <SectionHead eyebrow={t.capEyebrow} line1={t.capH1} line2={t.capH2} />
    <div class="cap-grid">
      {#each CAPABILITIES as d, i (d.title.en)}
        <div class="cap" data-reveal>
          <div class="mono eyebrow"><bdi class="num">0{i + 1}</bdi></div>
          <h3>{d.title[locale]}</h3>
          <p class="tag">{d.tag[locale]}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
