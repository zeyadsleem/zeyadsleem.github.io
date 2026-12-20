<script lang="ts">
	import { ArrowUpRight, Code2 } from '@lucide/svelte';
	import type { ProjectCategory } from '#lib/i18n/content.ts';
	import { prefs } from '#lib/state/preferences.svelte.ts';

	const directory = $derived(prefs.copy.directory);
	let activeFilter = $state<ProjectCategory>('all');

	const filteredProjects = $derived(
		activeFilter === 'all'
			? directory.projects
			: directory.projects.filter((project) => project.category === activeFilter)
	);
</script>

<section id="index" class="border-b border-[var(--border)] bg-[var(--bg-subtle)]/35 py-20 sm:py-24">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
			<div class="max-w-2xl">
				<p class="font-mono-tech text-xs font-medium tracking-wider text-[var(--accent)] uppercase">
					{directory.eyebrow}
				</p>
				<h2 class="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
					{directory.heading}
				</h2>
				<p class="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
					{directory.subheading}
				</p>
			</div>

			<!-- Filter Pills -->
			<div class="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
				{#each directory.filters as filter (filter.id)}
					<button
						type="button"
						aria-pressed={activeFilter === filter.id}
						onclick={() => (activeFilter = filter.id)}
						class="rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors {activeFilter === filter.id
							? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
							: 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'}"
					>
						{filter.label}
					</button>
				{/each}
			</div>
		</div>

		<!-- Grid -->
		<div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each filteredProjects as project (project.name)}
				<article
					class="surface-card-interactive flex flex-col justify-between rounded-2xl p-5"
				>
					<div>
						<div class="flex items-center justify-between gap-2">
							<span class="font-mono-tech text-[11px] font-medium text-[var(--accent)]" dir="ltr">
								{project.language}
							</span>
							<span class="font-mono-tech text-[11px] text-[var(--text-dim)]" dir="ltr">
								/{project.name}
							</span>
						</div>

						<h3 class="mt-3 text-base font-bold text-[var(--text)]">
							{project.title}
						</h3>

						<p class="mt-2 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
							{project.description}
						</p>

						<div class="mt-4 flex flex-wrap gap-1.5">
							{#each project.highlights as item (item)}
								<span
									class="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]"
								>
									{item}
								</span>
							{/each}
						</div>
					</div>

					<div class="mt-5 flex items-center gap-3 border-t border-[var(--border)] pt-4">
						{#if project.liveUrl}
							<a
								href={project.liveUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
							>
								<span>{directory.liveLabel}</span>
								<ArrowUpRight class="h-3.5 w-3.5" />
							</a>
						{/if}
						<a
							href={project.repoUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
						>
							<Code2 class="h-3.5 w-3.5" />
							<span>{directory.repoLabel}</span>
						</a>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
