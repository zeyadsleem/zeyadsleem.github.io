<script lang="ts">
  import { nums } from "./bidi.ts";

  let { eyebrow, line1, line2 }: { eyebrow: string; line1: string; line2: string } = $props();
</script>

<div class="sec-head" data-reveal>
  <div>
    <div class="mono eyebrow">{@html nums(eyebrow)}</div>
    <h2 class="display">{line1}<br />{line2}</h2>
  </div>
</div>
