<script lang="ts">
	import { ArrowUpRight, Layers, Code2 } from '@lucide/svelte';
	import { prefs } from '$lib/state/preferences.svelte';

	const section = $derived(prefs.copy.featured);
</script>

<section id="work" class="border-b border-[var(--border)] py-20 sm:py-24">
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

		<div class="mt-12 grid gap-6 lg:grid-cols-2">
			{#each section.cases as study (study.id)}
				<article
					class="surface-card-interactive flex flex-col justify-between rounded-2xl p-6 sm:p-7"
				>
					<div>
						<!-- Top Row -->
						<div class="flex flex-wrap items-center justify-between gap-2">
							<span class="font-mono-tech text-xs font-semibold text-[var(--accent)]">
								<span dir="ltr">/{study.number}</span> · {study.role}
							</span>
							<span
								class="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[11px] text-[var(--text-dim)]"
							>
								{study.period}
							</span>
						</div>

						<!-- Title -->
						<h3 class="mt-4 text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
							{study.title}
						</h3>
						<p class="mt-1 text-sm font-medium text-[var(--accent)]">{study.subtitle}</p>

						<p class="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
							{study.summary}
						</p>

						<!-- Metrics -->
						<div
							class="mt-6 grid grid-cols-3 gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3"
						>
							{#each study.metrics as metric (metric.label)}
								<div class="px-1">
									<p class="font-mono-tech text-xs font-bold text-[var(--text)] sm:text-sm">
										{metric.value}
									</p>
									<p class="mt-0.5 text-[11px] text-[var(--text-dim)]">{metric.label}</p>
								</div>
							{/each}
						</div>

						<!-- Tech Tags -->
						<div class="mt-5 flex flex-wrap gap-1.5">
							{#each study.stack as tech (tech)}
								<span
									class="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
								>
									{tech}
								</span>
							{/each}
						</div>
					</div>

					<!-- Actions -->
					<div class="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
						<button
							type="button"
							onclick={() => prefs.openCase(study.id)}
							class="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
						>
							<Layers class="h-3.5 w-3.5" />
							<span>{section.inspectArch}</span>
						</button>

						{#if study.liveUrl}
							<a
								href={study.liveUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
							>
								<span>{section.liveSite}</span>
								<ArrowUpRight class="h-3.5 w-3.5 text-[var(--accent)]" />
							</a>
						{/if}

						{#if study.repoUrl}
							<a
								href={study.repoUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
							>
								<Code2 class="h-3.5 w-3.5" />
								<span>{section.sourceCode}</span>
							</a>
						{/if}
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
