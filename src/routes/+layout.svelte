<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	let { children } = $props();
	onMount(() => {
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
		return () => io.disconnect();
	});
</script>

<svelte:head>
	<title>Zeyad Sleem — Systems & Full-Stack Engineer</title>
	<meta name="description" content="Zeyad Sleem builds resilient Go backends, edge-first SvelteKit products, and the Arabic CS Library. Cairo, Egypt." />
</svelte:head>

<a href="#main" class="skip-link">Skip to main content</a>
{@render children()}
