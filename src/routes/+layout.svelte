<script lang="ts">
	import '#lib/fonts.css';
	import '../app.css';
	import { onMount } from 'svelte';
	import { registerPortfolioTools } from '#lib/webmcp.ts';
	// Critical hero faces, preloaded so the name/title/body paint in the real
	// font on first load (both languages: also makes the lang toggle instant).
	import archivo300 from '@fontsource/archivo/files/archivo-latin-300-normal.woff2?url';
	import archivo600 from '@fontsource/archivo/files/archivo-latin-600-normal.woff2?url';
	import archivo800 from '@fontsource/archivo/files/archivo-latin-800-normal.woff2?url';
	import cairo600 from '@fontsource/cairo/files/cairo-arabic-600-normal.woff2?url';
	import cairo800 from '@fontsource/cairo/files/cairo-arabic-800-normal.woff2?url';
	import tajawalAr400 from '@fontsource/tajawal/files/tajawal-arabic-400-normal.woff2?url';
	import tajawalLat400 from '@fontsource/tajawal/files/tajawal-latin-400-normal.woff2?url';
	const criticalFonts = [archivo800, archivo300, archivo600, cairo800, cairo600, tajawalAr400, tajawalLat400];
	let { children } = $props();
	onMount(() => {
		// WebMCP: expose safe portfolio tools to visiting AI agents
		// (no-op where document.modelContext is unavailable).
		const stopWebMcp = registerPortfolioTools();
		const els = document.querySelectorAll('[data-reveal]');
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); }
				}
			},
			{ threshold: 0.08 }
		);
		els.forEach((el) => io.observe(el));
		// magnetic buttons (tasteful, pointer-only, respects reduced motion)
		if (window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			document.querySelectorAll<HTMLElement>('.magnetic').forEach((el) => {
				el.addEventListener('pointermove', (ev) => {
					const r = el.getBoundingClientRect();
					el.style.transform = `translate(${(ev.clientX - r.left - r.width / 2) * 0.18}px, ${(ev.clientY - r.top - r.height / 2) * 0.28}px)`;
				});
				el.addEventListener('pointerleave', () => { el.style.transform = ''; });
			});
		}
		return () => {
			io.disconnect();
			stopWebMcp();
		};
	});
</script>


<svelte:head>
	{#each criticalFonts as href}
		<link rel="preload" as="font" type="font/woff2" crossorigin="anonymous" {href} />
	{/each}
</svelte:head>

{@render children()}
