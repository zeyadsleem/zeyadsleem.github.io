<script lang="ts">
	import { ArrowUpRight, Layers, Code2 } from '@lucide/svelte';
	import { prefs } from '#lib/state/preferences.svelte.ts';
	import { MAWID_IMG, NOOR_IMG, DELIVERY_IMG, BEEKING_IMG } from '#lib/assets/images.ts';

	const section = $derived(prefs.copy.featured);

	const visuals: Record<string, { word: string; gradient: string; image?: string }> = {
		mawid: {
			word: 'موعد',
			gradient: 'linear-gradient(135deg,#064e3b,#0f766e 55%,#d4a94e)',
			image: MAWID_IMG
		},
		'delevery-platform': {
			word: 'توصيل',
			gradient: 'linear-gradient(135deg,#111827,#1e3a5f 55%,#f59e0b)',
			image: DELIVERY_IMG
		},
		'noor-quran': {
			word: 'نور',
			gradient: 'linear-gradient(135deg,#04150f,#0b3d2e 55%,#c9a227)',
			image: NOOR_IMG
		},
		'beeking-etman-website': {
			word: 'مملكة النحل',
			gradient: 'linear-gradient(135deg,#1f170e,#7c4a12 55%,#b7791f)',
			image: BEEKING_IMG
		},
		'whatsapp-gateway': {
			word: 'Gateway',
			gradient: 'linear-gradient(135deg,#052e22,#128c7e 60%,#25d366)'
		},
		'arabic-cs-library': {
			word: 'المكتبة العربية',
			gradient: 'linear-gradient(135deg,#1e1b4b,#4338ca 55%,#38bdf8)'
		}
	};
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
					class="surface-card-interactive flex flex-col justify-between overflow-hidden rounded-2xl"
				>
					<div
						class="project-visual relative flex h-36 items-end overflow-hidden p-5 sm:h-44"
						style="background:{visuals[study.id]?.gradient ?? 'var(--accent)'}"
						aria-hidden="true"
					>
						{#if visuals[study.id]?.image}
							<img
								src={visuals[study.id].image}
								alt=""
								loading="lazy"
								class="absolute inset-0 h-full w-full object-cover object-top"
								onerror={(e) => ((e.currentTarget as HTMLImageElement).style.display = 'none')}
							/>
							<div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"></div>
						{/if}
						<div
							class="absolute inset-0 opacity-20"
							style="background-image:radial-gradient(circle at 20% 20%,white 1px,transparent 1px);background-size:22px 22px"
						></div>
						<span class="relative text-4xl font-black text-white/95 drop-shadow sm:text-5xl">
							{visuals[study.id]?.word ?? study.title}
						</span>
						<span
							class="font-mono-tech absolute top-4 end-4 rounded-md bg-black/30 px-2 py-0.5 text-[11px] text-white"
							dir="ltr">/{study.number}</span
						>
					</div>
					<div class="flex flex-1 flex-col justify-between p-6 sm:p-7">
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
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
