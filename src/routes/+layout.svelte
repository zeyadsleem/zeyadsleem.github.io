<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { prefs } from '$lib/state/preferences.svelte';

	let { children } = $props();

	onMount(() => {
		prefs.init();
		const els = document.querySelectorAll('section > div, article');
		els.forEach((el) => el.setAttribute('data-reveal', ''));
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (e.isIntersecting) {
						e.target.classList.add('revealed');
						io.unobserve(e.target);
					}
				}
			},
			{ threshold: 0.08 }
		);
		els.forEach((el) => io.observe(el));
		return () => io.disconnect();
	});
</script>

<svelte:head>
	<title>{prefs.copy.meta.title}</title>
	<meta name="description" content={prefs.copy.meta.description} />
</svelte:head>

<a href="#main-content" class="skip-link">
	{prefs.locale === 'ar' ? 'تخطي إلى المحتوى الرئيسي' : 'Skip to main content'}
</a>

{@render children()}

{#if prefs.toastMessage}
	<div
		role="status"
		aria-live="polite"
		class="font-mono-tech fixed bottom-5 inset-inline-end-5 z-50 rounded-xl border border-[var(--accent)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] shadow-lg"
	>
		{prefs.toastMessage}
	</div>
{/if}
