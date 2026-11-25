<script lang="ts">
	import Capabilities from '$lib/components/Capabilities.svelte';
	import CaseStudyModal from '$lib/components/CaseStudyModal.svelte';
	import CommandPalette from '$lib/components/CommandPalette.svelte';
	import Contact from '$lib/components/Contact.svelte';
	import FeaturedWork from '$lib/components/FeaturedWork.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Navbar from '$lib/components/Navbar.svelte';
	import ProjectIndex from '$lib/components/ProjectIndex.svelte';
</script>

<Navbar />

<main id="main-content">
	<Hero />
	<FeaturedWork />
	<ProjectIndex />
	<Capabilities />
	<Contact />
</main>

<Footer />
<CaseStudyModal />
<CommandPalette />
