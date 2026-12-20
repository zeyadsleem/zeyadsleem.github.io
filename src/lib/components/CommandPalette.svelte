<script lang="ts">
	import { ArrowRight, Copy, Globe, Layers, Search, SunMoon } from '@lucide/svelte';
	import { PROFILE } from '#lib/i18n/content.ts';
	import { prefs } from '#lib/state/preferences.svelte.ts';

	interface PaletteItem {
		id: string;
		group: 'sections' | 'cases' | 'actions';
		label: string;
		hint?: string;
		run: () => void;
	}

	let query = $state('');
	let activeIndex = $state(0);
	let inputEl = $state<HTMLInputElement | null>(null);

	const copy = $derived(prefs.copy);

	const allItems = $derived<PaletteItem[]>([
		{
			id: 'nav-work',
			group: 'sections',
			label: copy.nav.work,
			hint: '#work',
			run: () => jumpTo('#work')
		},
		{
			id: 'nav-index',
			group: 'sections',
			label: copy.nav.index,
			hint: '#index',
			run: () => jumpTo('#index')
		},
		{
			id: 'nav-capabilities',
			group: 'sections',
			label: copy.nav.capabilities,
			hint: '#capabilities',
			run: () => jumpTo('#capabilities')
		},
		{
			id: 'nav-contact',
			group: 'sections',
			label: copy.nav.contact,
			hint: '#contact',
			run: () => jumpTo('#contact')
		},
		...copy.featured.cases.map((c) => ({
			id: `case-${c.id}`,
			group: 'cases' as const,
			label: c.title,
			hint: c.subtitle,
			run: () => {
				prefs.paletteOpen = false;
				prefs.openCase(c.id);
			}
		})),
		{
			id: 'action-lang',
			group: 'actions',
			label: `${copy.nav.switchLang} (${prefs.locale === 'en' ? 'Arabic RTL' : 'English LTR'})`,
			run: () => {
				prefs.toggleLocale();
				prefs.paletteOpen = false;
			}
		},
		{
			id: 'action-theme',
			group: 'actions',
			label: copy.nav.toggleTheme,
			hint: prefs.theme === 'dark' ? 'Light' : 'Dark',
			run: () => {
				prefs.toggleTheme();
				prefs.paletteOpen = false;
			}
		},
		{
			id: 'action-copy-email',
			group: 'actions',
			label: `${copy.contact.copyEmail}: ${PROFILE.email}`,
			run: async () => {
				try {
					await navigator.clipboard.writeText(PROFILE.email);
					prefs.notify(copy.contact.copiedEmail);
				} catch {
					prefs.notify(PROFILE.email);
				}
				prefs.paletteOpen = false;
			}
		}
	]);

	const filteredItems = $derived.by(() => {
		const q = query.trim().toLowerCase();
		if (!q) return allItems;
		return allItems.filter(
			(item) =>
				item.label.toLowerCase().includes(q) || (item.hint?.toLowerCase().includes(q) ?? false)
		);
	});

	function jumpTo(hash: string) {
		prefs.paletteOpen = false;
		const el = document.querySelector(hash);
		el?.scrollIntoView({ behavior: 'smooth' });
	}

	function close() {
		prefs.paletteOpen = false;
		query = '';
		activeIndex = 0;
	}

	$effect(() => {
		const onGlobalKey = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
				e.preventDefault();
				prefs.paletteOpen = !prefs.paletteOpen;
			}
		};
		window.addEventListener('keydown', onGlobalKey);
		return () => window.removeEventListener('keydown', onGlobalKey);
	});

	$effect(() => {
		if (!prefs.paletteOpen) return;
		query = '';
		activeIndex = 0;
		queueMicrotask(() => inputEl?.focus());

		const onModalKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				e.preventDefault();
				close();
			} else if (e.key === 'ArrowDown') {
				e.preventDefault();
				if (filteredItems.length > 0) {
					activeIndex = (activeIndex + 1) % filteredItems.length;
				}
			} else if (e.key === 'ArrowUp') {
				e.preventDefault();
				if (filteredItems.length > 0) {
					activeIndex = (activeIndex - 1 + filteredItems.length) % filteredItems.length;
				}
			} else if (e.key === 'Enter') {
				const selected = filteredItems[activeIndex];
				if (selected) {
					e.preventDefault();
					selected.run();
				}
			}
		};
		window.addEventListener('keydown', onModalKey);
		return () => window.removeEventListener('keydown', onModalKey);
	});
</script>

{#if prefs.paletteOpen}
	<div
		class="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
		role="dialog"
		aria-modal="true"
		aria-label="Command palette"
	>
		<button type="button" class="absolute inset-0 cursor-default" aria-label="Close" onclick={close}></button>

		<div class="surface-card relative z-10 w-full max-w-xl overflow-hidden rounded-2xl">
			<div class="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
				<Search class="h-4 w-4 shrink-0 text-[var(--accent)]" />
				<input
					bind:this={inputEl}
					bind:value={query}
					type="text"
					placeholder={copy.palette.placeholder}
					class="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-dim)] focus:outline-none"
				/>
				<kbd
					class="font-mono-tech shrink-0 rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[10px] text-[var(--text-dim)]"
				>
					{copy.palette.closeHint}
				</kbd>
			</div>

			<div class="max-h-80 overflow-y-auto p-2">
				{#if filteredItems.length === 0}
					<p class="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
						{copy.palette.empty}
					</p>
				{:else}
					<ul role="listbox" class="space-y-1">
						{#each filteredItems as item, idx (item.id)}
							<li>
								<button
									type="button"
									role="option"
									aria-selected={activeIndex === idx}
									onclick={item.run}
									onmouseenter={() => (activeIndex = idx)}
									class="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-start text-sm transition-colors {activeIndex === idx
										? 'bg-[var(--accent-soft)] text-[var(--text)]'
										: 'text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]'}"
								>
									<span class="flex items-center gap-2.5 truncate">
										{#if item.group === 'cases'}
											<Layers class="h-4 w-4 shrink-0 text-[var(--accent)]" />
										{:else if item.id === 'action-lang'}
											<Globe class="h-4 w-4 shrink-0 text-[var(--accent)]" />
										{:else if item.id === 'action-theme'}
											<SunMoon class="h-4 w-4 shrink-0 text-[var(--accent)]" />
										{:else if item.id === 'action-copy-email'}
											<Copy class="h-4 w-4 shrink-0 text-[var(--accent)]" />
										{:else}
											<ArrowRight class="h-4 w-4 shrink-0 text-[var(--accent)]" />
										{/if}
										<span class="truncate font-medium text-[var(--text)]">{item.label}</span>
									</span>

									{#if item.hint}
										<span class="font-mono-tech shrink-0 text-[11px] text-[var(--text-dim)]">
											{item.hint}
										</span>
									{/if}
								</button>
							</li>
						{/each}
					</ul>
				{/if}
			</div>
		</div>
	</div>
{/if}
