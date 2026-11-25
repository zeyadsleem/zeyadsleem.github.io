<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { prefs } from '$lib/state/preferences.svelte';

	let { children } = $props();

	onMount(() => {
		prefs.init();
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
