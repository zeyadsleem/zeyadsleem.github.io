<script lang="ts">
	import { base } from '$app/paths';
	import { ArrowDownRight, ArrowUpRight, MapPin, Terminal } from '@lucide/svelte';
	import { PROFILE } from '$lib/i18n/content';
	import { PORTRAIT } from '$lib/assets/images';
	import { prefs } from '$lib/state/preferences.svelte';

	const hero = $derived(prefs.copy.hero);
	let activeTabId = $state<'profile' | 'go' | 'edge'>('profile');
	let cairoTime = $state('--:--');

	const activeTab = $derived(
		hero.terminalTabs.find((tab) => tab.id === activeTabId) ?? hero.terminalTabs[0]
	);

	$effect(() => {
		const localeTag = prefs.locale === 'ar' ? 'ar-EG' : 'en-GB';
		const updateClock = () => {
			try {
				cairoTime = new Intl.DateTimeFormat(localeTag, {
					timeZone: PROFILE.locationTz,
					hour: '2-digit',
					minute: '2-digit',
					hour12: false
				}).format(new Date());
			} catch {
				cairoTime = 'UTC+2';
			}
		};
		updateClock();
		const id = setInterval(updateClock, 30_000);
		return () => clearInterval(id);
	});
</script>

<section id="top" class="relative overflow-hidden border-b border-[var(--border)] bg-architectural-grid">
	<!-- Ambient accent glow -->
	<div
		aria-hidden="true"
		class="pointer-events-none absolute -top-24 inset-inline-end-0 h-96 w-96 rounded-full bg-[var(--accent)] opacity-[0.07] blur-3xl"
	></div>

	<div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-26">
		<div class="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
			<!-- Left Column: Positioning & CTA -->
			<div class="lg:col-span-7">
				<!-- Status Pill -->
				<div class="mb-6 flex flex-wrap items-center gap-3">
					<span
						class="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-medium text-[var(--text)]"
					>
						<span class="relative flex h-2 w-2">
							<span
								class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75"
							></span>
							<span class="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]"></span>
						</span>
						{hero.availability}
					</span>

					<span
						class="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs text-[var(--text-muted)]"
					>
						<MapPin class="h-3.5 w-3.5 text-[var(--accent)]" />
						<span>{hero.location}</span>
						<span aria-hidden="true" class="text-[var(--text-dim)]">·</span>
						<span dir="ltr">{cairoTime} EET</span>
					</span>
				</div>

				<p class="font-mono-tech mb-4 text-xs font-medium tracking-wider text-[var(--accent)] uppercase">
					{hero.eyebrow}
				</p>

				<h1
					class="text-4xl leading-[1.12] font-bold tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.5rem]"
				>
					{hero.headlineStart}
					<span class="font-serif-display text-gradient font-normal italic">
						{hero.headlineAccent}
					</span>
					{hero.headlineEnd}
				</h1>

				<p class="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
					{hero.subheadline}
				</p>

				<!-- Primary Actions -->
				<div class="mt-8 flex flex-wrap items-center gap-3.5">
					<a
						href="#contact"
						class="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-ink)] transition-transform hover:-translate-y-0.5 hover:bg-[var(--accent-strong)]"
					>
						<span>{hero.primaryCta}</span>
						<ArrowUpRight class="h-4 w-4" />
					</a>

					<a
						href="#work"
						class="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
					>
						<span>{hero.secondaryCta}</span>
						<ArrowDownRight class="h-4 w-4 text-[var(--accent)]" />
					</a>

					<a
						href={PROFILE.github}
						target="_blank"
						rel="noopener noreferrer"
						class="font-mono-tech inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
					>
						<span>GitHub</span>
						<ArrowUpRight class="h-3.5 w-3.5" />
					</a>
				</div>
			</div>

			<!-- Right Column: Portrait + Interactive System Spec Card -->
			<div class="lg:col-span-5">
				<div class="portrait-ring animate-fade-up relative mb-5 overflow-hidden rounded-2xl">
					<img
						src={PORTRAIT}
						alt={prefs.locale === 'ar' ? PROFILE.arabicName : PROFILE.name}
						width="800"
						height="1000"
						class="h-80 w-full object-cover object-top sm:h-96"
						onerror={(e) => {
							(e.currentTarget as HTMLImageElement).src = `${base}/avatar.jpg`;
						}}
					/>
					<div
						class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-5 pt-16"
					>
						<p class="text-lg font-bold text-white">
							{prefs.locale === 'ar' ? PROFILE.arabicName : PROFILE.name}
						</p>
						<p class="font-mono-tech text-xs text-white/80" dir="ltr">
							{PROFILE.handle} · Systems & Full-Stack
						</p>
					</div>
					<span
						class="animate-float font-mono-tech absolute top-4 end-4 rounded-full bg-black/45 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur"
						dir="ltr">Go · TypeScript · Edge</span
					>
				</div>
				<div class="surface-card overflow-hidden rounded-2xl">
					<!-- Profile Strip -->
					<div class="flex items-center justify-between gap-4 border-b border-[var(--border)] p-4 sm:p-5">
						<div class="flex items-center gap-3.5">
							<img
								src={`${base}/avatar.jpg`}
								alt={prefs.locale === 'ar' ? PROFILE.arabicName : PROFILE.name}
								width="52"
								height="52"
								class="h-13 w-13 rounded-xl border border-[var(--border-strong)] object-cover"
							/>
							<div>
								<p class="text-sm font-bold text-[var(--text)]">
									{prefs.locale === 'ar' ? PROFILE.arabicName : PROFILE.name}
								</p>
								<p class="font-mono-tech text-xs text-[var(--text-muted)]" dir="ltr">
									{PROFILE.handle} · Egypt
								</p>
							</div>
						</div>
						<span
							class="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--accent)]"
							dir="ltr"
						>
							since 2020
						</span>
					</div>

					<!-- Terminal Header & Tabs -->
					<div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5">
						<div class="flex items-center gap-2 text-xs text-[var(--text-muted)]">
							<Terminal class="h-3.5 w-3.5 text-[var(--accent)]" />
							<span class="font-mono-tech text-[11px]">{hero.terminalTitle}</span>
						</div>
						<div class="flex items-center gap-1" role="tablist" aria-label="System specs">
							{#each hero.terminalTabs as tab (tab.id)}
								<button
									type="button"
									role="tab"
									aria-selected={activeTabId === tab.id}
									onclick={() => (activeTabId = tab.id)}
									class="font-mono-tech rounded-md px-2 py-1 text-[11px] font-medium transition-colors {activeTabId === tab.id
										? 'bg-[var(--accent)] text-[var(--accent-ink)]'
										: 'text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text)]'}"
								>
									{tab.label}
								</button>
							{/each}
						</div>
					</div>

					<!-- Terminal Content -->
					<div class="p-4 sm:p-5" role="tabpanel">
						<dl class="space-y-2.5 text-xs">
							{#each activeTab.lines as line (line.key)}
								<div class="grid grid-cols-12 items-baseline gap-2 border-b border-[var(--border)] pb-2 last:border-b-0 last:pb-0">
									<dt class="font-mono-tech col-span-4 text-[11px] text-[var(--text-dim)]">
										{line.key}
									</dt>
									<dd
										class="font-mono-tech col-span-8 text-[12px] {line.highlight
											? 'font-semibold text-[var(--accent)]'
											: 'text-[var(--text)]'}"
									>
										{line.value}
									</dd>
								</div>
							{/each}
						</dl>
					</div>
				</div>
			</div>
		</div>

		<!-- Verified Metrics Bar -->
		<div class="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
			{#each hero.stats as stat (stat.label)}
				<div class="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
					<p class="font-mono-tech text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl" dir="ltr">
						{stat.value}
					</p>
					<p class="mt-1 text-xs font-medium text-[var(--text-muted)]">{stat.label}</p>
				</div>
			{/each}
		</div>

		<div class="mt-10 overflow-hidden border-y border-[var(--border)] py-3" dir="ltr" aria-hidden="true">
			<div class="marquee-track font-mono-tech text-xs font-semibold tracking-wider text-[var(--text-dim)] uppercase">
				{#each [0, 1] as copy (copy)}
					{#each ['Go', 'SvelteKit 3', 'TypeScript', 'Hono', 'Cloudflare D1', 'Better Auth', 'Drizzle', 'PostgreSQL', 'Playwright', 'Alchemy', 'Arabic RTL', 'AI Products'] as tech (tech)}
						<span>{tech}</span><span class="text-[var(--accent)]">✦</span>
					{/each}
				{/each}
			</div>
		</div>
	</div>
</section>
