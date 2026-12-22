<script lang="ts">
  import { PROFILE } from "#lib/i18n/content.ts";
  import { nums } from "#lib/ui/bidi.ts";
  import { COPY } from "../copy.ts";
  import { copyEmail, prefs } from "../preferences.svelte.ts";

  const t = $derived(COPY[prefs.locale]);
</script>

<section id="contact" class="contact">
  <div class="wrap" data-reveal>
    <div class="mono eyebrow">{@html nums(t.contactEyebrow)}</div>
    <h2 class="display">{t.contactH1}<br /><em>{t.contactH2}</em></h2>
    <p>{t.contactP}</p>
    <div class="contact-actions">
      <a
        class="btn btn-solid magnetic"
        href="mailto:{PROFILE.email}?subject={encodeURIComponent(t.subject)}">{t.emailMe}</a
      >
      <button class="btn btn-ghost magnetic" onclick={copyEmail}
        >{prefs.copied ? t.copied : t.copy}</button
      >
      <a class="btn btn-ghost magnetic" href={PROFILE.github} target="_blank" rel="noreferrer"
        >GitHub <span class="ext-arrow" aria-hidden="true">↗</span></a
      >
      <a class="btn btn-ghost magnetic" href={PROFILE.nafezly} target="_blank" rel="noreferrer"
        >{t.nafezly} <span class="ext-arrow" aria-hidden="true">↗</span></a
      >
      <a class="btn btn-ghost magnetic" href={PROFILE.mostaql} target="_blank" rel="noreferrer"
        >{t.mostaql} <span class="ext-arrow" aria-hidden="true">↗</span></a
      >
      <a class="btn btn-ghost magnetic" href={PROFILE.x} target="_blank" rel="noreferrer"
        >X / Twitter <span class="ext-arrow" aria-hidden="true">↗</span></a
      >
    </div>
    <p><a href={PROFILE.nafezlyService} target="_blank" rel="noreferrer">{t.service} <span class="ext-arrow" aria-hidden="true">↗</span></a></p>
    <p class="mono" dir="ltr" style="color:var(--faint)">{PROFILE.email}</p>
  </div>
</section>
