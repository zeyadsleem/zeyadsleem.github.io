<script lang="ts">
  // UI SDK dialog behavior (focus trap, Escape, outside press, focus
  // return, top layer) styled with the portfolio tokens via .arch-dialog.
  import {
    Dialog,
    DialogBackdrop,
    DialogClose,
    DialogContent,
    DialogTitle,
    DialogTrigger,
  } from "@ui-sdk/svelte/dialog";
  import { X } from "@lucide/svelte";
  import { nums } from "./bidi.ts";
  import type { Copy } from "#lib/features/portfolio/copy.ts";
  import type { Project } from "#lib/features/portfolio/data.ts";
  import type { Locale } from "#lib/i18n/content.ts";

  let { project, locale, t }: { project: Project; locale: Locale; t: Copy } = $props();
</script>

<Dialog>
  <DialogTrigger class="btn btn-ghost">{t.details}</DialogTrigger>
  <DialogBackdrop class="arch-backdrop" />
  <DialogContent class="arch-dialog" aria-label="{project.name[locale]} — {t.details}">
    <DialogClose class="arch-close" aria-label={t.close}><X size={16} aria-hidden="true" /></DialogClose>
    <DialogTitle class="display">{project.name[locale]}</DialogTitle>
    <h4>{t.challenge}</h4>
    <p>{@html nums(project.problem[locale])}</p>
    <h4>{t.system}</h4>
    <p>{@html nums(project.built[locale])}</p>
    <h4>{t.results}</h4>
    <p>{@html nums(project.result[locale])}</p>
    <h4>{t.gallery}</h4>
    <div class="gallery-strip">
      {#each project.gallery as g (g.caption.en)}
        <figure class="gallery-item">
          <img src={g.desktop} alt="{project.name[locale]} — {g.caption[locale]}" loading="lazy" decoding="async" width="960" height="600" />
          <img class="gallery-mobile" src={g.mobile} alt="{project.name[locale]} — {g.caption[locale]}" loading="lazy" decoding="async" width="390" height="844" />
          <figcaption>{g.caption[locale]}</figcaption>
        </figure>
      {/each}
    </div>
    <p class="dialog-actions">
      <a class="btn btn-solid" href={project.live} target="_blank" rel="noreferrer">{t.live}</a>
    </p>
  </DialogContent>
</Dialog>
