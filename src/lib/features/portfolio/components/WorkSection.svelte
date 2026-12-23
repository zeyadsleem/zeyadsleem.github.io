<script lang="ts">
  import { ArrowUpRight } from "@lucide/svelte";
  import ProjectDialog from "#lib/ui/ProjectDialog.svelte";
  import SectionHead from "#lib/ui/SectionHead.svelte";
  import { nums } from "#lib/ui/bidi.ts";
  import { COPY } from "../copy.ts";
  import { MORE_WORK, PROJECTS } from "../data.ts";
  import { prefs } from "../preferences.svelte.ts";

  const t = $derived(COPY[prefs.locale]);
  const locale = $derived(prefs.locale);
</script>

<section id="work" class="work-sec">
  <div class="wrap">
    <SectionHead eyebrow={t.workEyebrow} line1={t.workH1} line2={t.workH2} />
    <div class="work-list">
      {#each PROJECTS as p, i (p.id)}
        <article class={["work-card", { flip: i % 2 === 1 }]} data-reveal>
          <a
            class="work-media"
            href={p.live}
            target="_blank"
            rel="noreferrer"
            aria-label="{p.name[locale]} — {t.live}"
          >
            <span class="browser-bar" aria-hidden="true"><i></i><i></i><i></i></span>
            <picture>
              <source media="(max-width: 760px)" srcset={p.imgMobile[locale]} />
              <img
                src={p.img[locale]}
                alt="{p.name[locale]} — {t.shot}"
                loading="lazy"
                decoding="async"
                width="1280"
                height="800"
              />
            </picture>
            <span class="media-tag mono"><bdi class="num">{p.num}</bdi> · {p.name[locale]}</span>
          </a>
          <div class="work-body">
            <div class="mono case-num"><bdi class="num">{p.num}</bdi> — {p.tag[locale]}</div>
            <h3 class="display">{p.name[locale]}</h3>
            <p class="case-sum">{@html nums(p.sum[locale])}</p>
            <div class="work-actions">
              <a class="btn btn-solid work-live" href={p.live} target="_blank" rel="noreferrer"
                >{t.live}<ArrowUpRight class="ext-arrow" size={16} aria-hidden="true" /></a
              >
              <ProjectDialog project={p} {locale} {t} />
              <a class="work-code" href={p.repo} target="_blank" rel="noreferrer"
                >{t.code} <ArrowUpRight class="ext-arrow" size={16} aria-hidden="true" /></a
              >
            </div>
          </div>
        </article>
      {/each}
    </div>

    <div class="more-block" data-reveal>
      <div class="mono eyebrow">{@html nums(t.moreEyebrow)}</div>
      <h2 class="display more-h">{t.moreH}</h2>
      <div class="more-grid">
        {#each MORE_WORK as m (m.href)}
          <a class="more-card" href={m.href} target="_blank" rel="noreferrer">
            <h3>{m.name[locale]} <ArrowUpRight class="ext-arrow" size={16} aria-hidden="true" /></h3>
            <p>{@html nums(m.sum[locale])}</p>
          </a>
        {/each}
      </div>
    </div>
  </div>
</section>
