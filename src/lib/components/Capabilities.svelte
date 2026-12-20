<script lang="ts">
	import { Cpu, Globe, Layers, ShieldCheck } from '@lucide/svelte';
	import { prefs } from '#lib/state/preferences.svelte.ts';

	const section = $derived(prefs.copy.capabilities);

	const domainIcons = {
		backend: Cpu,
		fullstack: Layers,
		'ui-rtl': Globe,
		ops: ShieldCheck
	} as const;
</script>

<section id="capabilities" class="border-b border-[var(--border)] py-20 sm:py-24">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="max-w-3xl">
			<p class="font-mono-tech text-xs font-medium tracking-wider text-[var(--accent)] uppercase">
				{section.eyebrow}
			</p>
			<h2 class="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
				{section.heading}
			</h2>
			<p class="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
				{section.subheading}
			</p>
		</div>

		<!-- Capability Domains -->
		<div class="mt-12 grid gap-5 md:grid-cols-2">
			{#each section.domains as domain (domain.id)}
				{const Icon = $derived(domainIcons[domain.id as keyof typeof domainIcons] ?? Cpu)}
				<div class="surface-card rounded-2xl p-6">
					<div class="flex items-start gap-3.5">
						<div
							class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]"
						>
							<Icon class="h-5 w-5" />
						</div>
						<div>
							<h3 class="text-lg font-bold text-[var(--text)]">{domain.title}</h3>
							<p class="mt-1 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
								{domain.tagline}
							</p>
						</div>
					</div>

					<ul class="mt-5 space-y-2 border-t border-[var(--border)] pt-4">
						{#each domain.items as item (item)}
							<li class="flex items-center gap-2.5 text-xs text-[var(--text)] sm:text-sm">
								<span class="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true"></span>
								<span>{item}</span>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>

		<!-- Engineering Principles -->
		<div class="mt-16">
			<h3 class="font-mono-tech text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
				{section.principlesHeading}
			</h3>

			<div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{#each section.principles as principle (principle.index)}
					<div class="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
						<span class="font-mono-tech text-xs font-bold text-[var(--accent)]" dir="ltr">
							/{principle.index}
						</span>
						<h4 class="mt-2.5 text-base font-bold text-[var(--text)]">{principle.title}</h4>
						<p class="mt-2 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
							{principle.description}
						</p>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
