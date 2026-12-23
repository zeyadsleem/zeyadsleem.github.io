<script lang="ts">
  // Page = composition only. Layers: ui (tokens/primitives) ->
  // features/portfolio (copy, data, state, sections) -> this page.
  import AboutSection from "#lib/features/portfolio/components/AboutSection.svelte";
  import CapabilitiesSection from "#lib/features/portfolio/components/CapabilitiesSection.svelte";
  import ContactSection from "#lib/features/portfolio/components/ContactSection.svelte";
  import Hero from "#lib/features/portfolio/components/Hero.svelte";
  import SiteFooter from "#lib/features/portfolio/components/SiteFooter.svelte";
  import SiteNav from "#lib/features/portfolio/components/SiteNav.svelte";
  import WorkSection from "#lib/features/portfolio/components/WorkSection.svelte";
  import { JsonLd, MetaTags } from "svelte-meta-tags";
  import { initPreferences, prefs } from "#lib/features/portfolio/preferences.svelte.ts";
  import { jsonLd, seoMeta } from "#lib/features/portfolio/seo.ts";

  $effect(() => {
    initPreferences();
  });
</script>

<MetaTags {...seoMeta(prefs.locale)} />
<JsonLd schema={jsonLd} />

<SiteNav />
<main id="main">
  <Hero />
  <WorkSection />
  <CapabilitiesSection />
  <AboutSection />
  <ContactSection />
</main>
<SiteFooter />
