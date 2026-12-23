<script lang="ts">
	import '#lib/fonts.css';
	import '../app.css';
	import { onMount } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import { registerPortfolioTools } from '#lib/webmcp.ts';
	import { withPageTransition } from '#lib/ui/page-transition.ts';

	// Route changes (present and future pages): fast view-transition
	// crossfade/slide instead of an instant swap. Hash-only section jumps
	// are handled by the anchor delegation below; reduced-motion and
	// unsupported browsers navigate instantly.
	onNavigate((navigation) => {
		if (!navigation.to || navigation.from?.url.pathname === navigation.to.url.pathname) return;
		return new Promise<void>((resolve) => {
			void withPageTransition('route', async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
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
		// Section navigation as a page transition: crossfade/slide to the
		// target section in ~280ms instead of a long smooth-scroll or an
		// instant jump. The skip link keeps native instant focus behavior;
		// modified clicks and reduced-motion keep native behavior too
		// (reduced-motion: instant jump via the helper's fallback).
		const onAnchorClick = (ev: MouseEvent) => {
			if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
			const link = (ev.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
			if (!link || link.classList.contains('skip-link')) return;
			const id = link.getAttribute('href')?.slice(1);
			const target = id ? document.getElementById(id) : null;
			if (!target) return;
			ev.preventDefault();
			void withPageTransition('section', () => {
				// Reveal the destination before the new snapshot is taken,
				// so it never crossfades to still-hidden content.
				target.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('revealed'));
				if (target.hasAttribute('data-reveal')) target.classList.add('revealed');
				const root = document.documentElement;
				const prevBehavior = root.style.scrollBehavior;
				root.style.scrollBehavior = 'auto';
				target.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
				root.style.scrollBehavior = prevBehavior;
				history.pushState(null, '', `#${id}`);
			}).then((animated) => {
				if (!animated && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
					// No View Transitions support: Svelte/CSS fallback enter.
					target.classList.remove('section-enter');
					void target.offsetWidth;
					target.classList.add('section-enter');
					target.addEventListener('animationend', () => target.classList.remove('section-enter'), { once: true });
				}
			});
		};
		document.addEventListener('click', onAnchorClick);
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
			document.removeEventListener('click', onAnchorClick);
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
