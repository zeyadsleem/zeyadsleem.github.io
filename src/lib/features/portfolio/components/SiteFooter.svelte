<script lang="ts">
  import { ArrowUp } from "@lucide/svelte";
  import { PROFILE } from "#lib/i18n/content.ts";
  import { nums } from "#lib/ui/bidi.ts";
  import { COPY } from "../copy.ts";
  import { prefs } from "../preferences.svelte.ts";

  const t = $derived(COPY[prefs.locale]);
</script>

<footer>
  <div class="wrap foot-in">
    <span>{@html nums(t.footer)}</span>
    <span
      ><a href="#top">{t.top} <ArrowUp size={14} aria-hidden="true" /></a> ·
      <a href={PROFILE.github} target="_blank" rel="noreferrer" dir="ltr">github.com/zeyadsleem</a
      ></span
    >
  </div>
</footer>
