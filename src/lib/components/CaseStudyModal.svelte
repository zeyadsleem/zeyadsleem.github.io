<script lang="ts">
	import { ArrowUpRight, CheckCircle2, Code2, X } from '@lucide/svelte';
	import { prefs } from '#lib/state/preferences.svelte.ts';

	const study = $derived(prefs.activeCase);
	const labels = $derived(prefs.copy.featured);

	$effect(() => {
		if (!study) return;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';

		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				prefs.closeCase();
			}
		};
		window.addEventListener('keydown', onKeyDown);

		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener('keydown', onKeyDown);
		};
	});
</script>

{#if study}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
		role="dialog"
		aria-modal="true"
		aria-labelledby="case-modal-title"
	>
		<!-- Backdrop click target -->
		<button
			type="button"
			class="absolute inset-0 cursor-default"
			aria-label={labels.closeModal}
			onclick={() => prefs.closeCase()}
		></button>

		<div
			class="surface-card relative z-10 max-h-[88dvh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8"
		>
			<!-- Modal Header -->
			<div class="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
				<div>
					<span class="font-mono-tech text-xs font-semibold text-[var(--accent)]">
						<span dir="ltr">/{study.number}</span> · {study.role}
					</span>
					<h3 id="case-modal-title" class="mt-1.5 text-2xl font-bold text-[var(--text)]">
						{study.title}
					</h3>
					<p class="mt-1 text-sm text-[var(--text-muted)]">{study.subtitle}</p>
				</div>

				<button
					type="button"
					onclick={() => prefs.closeCase()}
					class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
					aria-label={labels.closeModal}
				>
					<X class="h-4 w-4" />
				</button>
			</div>

			<!-- Body -->
			<div class="mt-6 space-y-6">
				<div class="grid gap-4 sm:grid-cols-2">
					<div class="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
						<h4 class="font-mono-tech text-xs font-semibold text-[var(--warm)] uppercase">
							{labels.modalProblem}
						</h4>
						<p class="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
							{study.architecture.problem}
						</p>
					</div>

					<div class="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
						<h4 class="font-mono-tech text-xs font-semibold text-[var(--accent)] uppercase">
							{labels.modalSolution}
						</h4>
						<p class="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
							{study.architecture.solution}
						</p>
					</div>
				</div>

				<!-- Pipeline -->
				<div>
					<h4 class="font-mono-tech text-xs font-semibold text-[var(--text)] uppercase">
						{labels.modalPipeline}
					</h4>
					<ol class="mt-3 space-y-2">
						{#each study.architecture.pipeline as step, idx (step)}
							<li
								class="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3 text-xs sm:text-sm"
							>
								<span
									class="font-mono-tech mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[var(--accent-soft)] text-[11px] font-bold text-[var(--accent)]"
								>
									{idx + 1}
								</span>
								<span class="font-mono-tech leading-relaxed text-[var(--text)]">{step}</span>
							</li>
						{/each}
					</ol>
				</div>

				<!-- Decisions -->
				<div>
					<h4 class="font-mono-tech text-xs font-semibold text-[var(--text)] uppercase">
						{labels.modalDecisions}
					</h4>
					<ul class="mt-3 space-y-2.5">
						{#each study.architecture.decisions as decision (decision)}
							<li class="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
								<CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
								<span>{decision}</span>
							</li>
						{/each}
					</ul>
				</div>

				<!-- Footer Links -->
				<div class="flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
					{#if study.liveUrl}
						<a
							href={study.liveUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-strong)]"
						>
							<span>{labels.liveSite}</span>
							<ArrowUpRight class="h-3.5 w-3.5" />
						</a>
					{/if}
					{#if study.repoUrl}
						<a
							href={study.repoUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
						>
							<Code2 class="h-3.5 w-3.5 text-[var(--accent)]" />
							<span>{labels.sourceCode}</span>
						</a>
					{/if}
				</div>
			</div>
		</div>
	</div>
{/if}
