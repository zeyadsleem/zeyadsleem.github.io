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
  import { initPreferences, prefs } from "#lib/features/portfolio/preferences.svelte.ts";

  $effect(() => {
    initPreferences();
  });
</script>

<svelte:head>
  <title>{prefs.locale === "ar" ? "زياد سليم — مهندس برمجيات" : "Zeyad Sleem — Software Engineer"}</title>
  <meta
    name="description"
    content={prefs.locale === "ar"
      ? "مهندس برمجيات (FDE) أبني منصات ويب متكاملة من الفكرة للإطلاق: حجز ومدفوعات، متاجر إلكترونية، أنظمة تشغيل ولوحات تحكم، بالعربي والإنجليزي."
      : "Software engineer (Forward Deployed Engineer) building complete web platforms from idea to launch: booking and payments, online stores, operations systems and dashboards, in Arabic and English."}
  />
</svelte:head>

<SiteNav />
<main id="main">
  <Hero />
  <WorkSection />
  <CapabilitiesSection />
  <AboutSection />
  <ContactSection />
</main>
<SiteFooter />
