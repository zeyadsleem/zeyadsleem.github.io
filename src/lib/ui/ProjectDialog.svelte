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
    <DialogClose class="arch-close" aria-label={t.close}>✕</DialogClose>
    <DialogTitle class="display">{project.name[locale]}</DialogTitle>
    <h4>{t.challenge}</h4>
    <p>{@html nums(project.problem[locale])}</p>
    <h4>{t.system}</h4>
    <p>{@html nums(project.built[locale])}</p>
    <h4>{t.results}</h4>
    <p>{@html nums(project.result[locale])}</p>
    <p class="dialog-actions">
      <a class="btn btn-solid" href={project.live} target="_blank" rel="noreferrer">{t.live}</a>
    </p>
  </DialogContent>
</Dialog>
