<script lang="ts">
	import { ArrowUp } from '@lucide/svelte';
	import { PROFILE } from '#lib/i18n/content.ts';
	import { prefs } from '#lib/state/preferences.svelte.ts';

	const footer = $derived(prefs.copy.footer);
	const year = new Date().getFullYear();
</script>

<footer class="border-t border-[var(--border)] bg-[var(--bg)]">
	<div
		class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-10 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-6 lg:px-8"
	>
		<div class="space-y-1">
			<p class="font-medium text-[var(--text)]">
				© {year} {footer.rights}
			</p>
			<p class="font-mono-tech text-[11px] text-[var(--text-dim)]">
				{footer.builtWith}
			</p>
		</div>

		<div class="flex flex-wrap items-center gap-4">
			<a
				href={PROFILE.github}
				target="_blank"
				rel="noopener noreferrer"
				class="font-mono-tech transition-colors hover:text-[var(--text)]"
			>
				GitHub
			</a>
			<a
				href={PROFILE.x}
				target="_blank"
				rel="noopener noreferrer"
				class="font-mono-tech transition-colors hover:text-[var(--text)]"
			>
				X
			</a>
			<a
				href={`mailto:${PROFILE.email}`}
				class="font-mono-tech transition-colors hover:text-[var(--text)]"
			>
				Email
			</a>
			<a
				href="#top"
				class="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
			>
				<span>{footer.backToTop}</span>
				<ArrowUp class="h-3.5 w-3.5 text-[var(--accent)]" />
			</a>
		</div>
	</div>
</footer>
