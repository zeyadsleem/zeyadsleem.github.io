<script lang="ts">
	import { Command, Globe, Menu, Moon, Sun, X } from '@lucide/svelte';
	import { prefs } from '#lib/state/preferences.svelte.ts';
	import { PROFILE } from '#lib/i18n/content.ts';

	let mobileOpen = $state(false);
	const t = $derived(prefs.copy.nav);

	const navLinks = $derived([
		{ href: '#work', label: t.work },
		{ href: '#index', label: t.index },
		{ href: '#capabilities', label: t.capabilities },
		{ href: '#contact', label: t.contact }
	]);

	function closeMobile() {
		mobileOpen = false;
	}
</script>

<header
	class="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg-glass)] backdrop-blur-md"
>
	<div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
		<!-- Brand -->
		<a
			href="#top"
			class="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text)]"
		>
			<span
				class="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono-tech text-xs font-semibold text-[var(--accent)] transition-colors group-hover:border-[var(--accent)]"
				aria-hidden="true"
			>
				ZS
			</span>
			<span class="font-mono-tech text-xs sm:text-sm" dir="ltr">{PROFILE.handle}</span>
		</a>

		<!-- Desktop Nav -->
		<nav aria-label="Primary" class="hidden items-center gap-6 md:flex">
			{#each navLinks as link (link.href)}
				<a
					href={link.href}
					class="text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<!-- Controls -->
		<div class="flex items-center gap-2">
			<button
				type="button"
				onclick={() => (prefs.paletteOpen = true)}
				class="hidden items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:inline-flex"
				aria-label={t.cmdHint}
			>
				<Command class="h-3.5 w-3.5 text-[var(--accent)]" />
				<span>{t.cmdHint}</span>
				<kbd
					class="font-mono-tech rounded border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 text-[10px] text-[var(--text-dim)]"
				>
					⌘K
				</kbd>
			</button>

			<button
				type="button"
				onclick={() => prefs.toggleLocale()}
				class="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
				aria-label="Switch language"
			>
				<Globe class="h-3.5 w-3.5 text-[var(--accent)]" />
				<span>{t.switchLang}</span>
			</button>

			<button
				type="button"
				onclick={() => prefs.toggleTheme()}
				class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
				aria-label={t.toggleTheme}
				title={t.toggleTheme}
			>
				{#if prefs.theme === 'dark'}
					<Sun class="h-4 w-4" />
				{:else}
					<Moon class="h-4 w-4" />
				{/if}
			</button>

			<button
				type="button"
				onclick={() => (mobileOpen = !mobileOpen)}
				class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)] md:hidden"
				aria-expanded={mobileOpen}
				aria-label={mobileOpen ? t.closeMenu : t.openMenu}
			>
				{#if mobileOpen}
					<X class="h-4 w-4" />
				{:else}
					<Menu class="h-4 w-4" />
				{/if}
			</button>
		</div>
	</div>

	{#if mobileOpen}
		<nav
			aria-label="Mobile"
			class="border-t border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-4 md:hidden"
		>
			<div class="flex flex-col gap-2">
				{#each navLinks as link (link.href)}
					<a
						href={link.href}
						onclick={closeMobile}
						class="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]"
					>
						{link.label}
					</a>
				{/each}
				<button
					type="button"
					onclick={() => {
						closeMobile();
						prefs.paletteOpen = true;
					}}
					class="mt-1 inline-flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--text-muted)]"
				>
					<span class="inline-flex items-center gap-2">
						<Command class="h-3.5 w-3.5 text-[var(--accent)]" />
						{t.cmdHint}
					</span>
					<kbd class="font-mono-tech text-[10px]">⌘K</kbd>
				</button>
			</div>
		</nav>
	{/if}
</header>
