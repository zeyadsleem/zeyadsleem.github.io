<script lang="ts">
	import { ArrowUpRight, Check, Copy, Mail, Send } from '@lucide/svelte';
	import { PROFILE } from '#lib/i18n/content.ts';
	import { prefs } from '#lib/state/preferences.svelte.ts';

	const section = $derived(prefs.copy.contact);
	let selectedOptionId = $state('fullstack');
	let copied = $state(false);

	const selectedOption = $derived(
		section.options.find((opt) => opt.id === selectedOptionId) ?? section.options[0]
	);

	const mailtoHref = $derived.by(() => {
		const subject = encodeURIComponent(`[Portfolio Inquiry] ${selectedOption.title}`);
		const body = encodeURIComponent(
			prefs.locale === 'ar'
				? `مرحباً زياد،\n\nأتواصل معك بخصوص: ${selectedOption.title}\n\nتفاصيل المشروع / الدور:\n- `
				: `Hi Zeyad,\n\nI'm reaching out regarding: ${selectedOption.title}\n\nProject / Role details:\n- `
		);
		return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
	});

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(PROFILE.email);
			copied = true;
			prefs.notify(section.copiedEmail);
			setTimeout(() => {
				copied = false;
			}, 2200);
		} catch {
			prefs.notify(PROFILE.email);
		}
	}
</script>

<section id="contact" class="py-20 sm:py-24">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="grid gap-10 lg:grid-cols-12">
			<!-- Left Column -->
			<div class="lg:col-span-5">
				<p class="font-mono-tech text-xs font-medium tracking-wider text-[var(--accent)] uppercase">
					{section.eyebrow}
				</p>
				<h2 class="mt-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
					{section.heading}
				</h2>
				<p class="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
					{section.subheading}
				</p>

				<!-- Direct Email Card -->
				<div class="surface-card mt-8 rounded-2xl p-5">
					<p class="font-mono-tech text-[11px] font-medium text-[var(--text-dim)] uppercase">
						{section.emailLabel}
					</p>
					<p class="font-mono-tech mt-1.5 text-sm font-semibold text-[var(--text)] sm:text-base" dir="ltr">
						{PROFILE.email}
					</p>

					<div class="mt-4 flex flex-wrap gap-2.5">
						<button
							type="button"
							onclick={copyEmail}
							class="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
						>
							{#if copied}
								<Check class="h-3.5 w-3.5 text-[var(--accent)]" />
								<span>{section.copiedEmail}</span>
							{:else}
								<Copy class="h-3.5 w-3.5 text-[var(--accent)]" />
								<span>{section.copyEmail}</span>
							{/if}
						</button>

						<a
							href={`mailto:${PROFILE.email}`}
							class="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
						>
							<Mail class="h-3.5 w-3.5" />
							<span>{section.directMail}</span>
						</a>
					</div>
				</div>

				<!-- Socials -->
				<div class="mt-6 grid grid-cols-2 gap-3">
					{#each section.socials as social (social.url)}
						<a
							href={social.url}
							target="_blank"
							rel="noopener noreferrer"
							class="surface-card-interactive flex items-center justify-between rounded-xl p-4"
						>
							<div>
								<p class="text-xs font-bold text-[var(--text)]">{social.label}</p>
								<p class="font-mono-tech mt-0.5 text-[11px] text-[var(--text-muted)]" dir="ltr">
									{social.handle}
								</p>
							</div>
							<ArrowUpRight class="h-4 w-4 text-[var(--accent)]" />
						</a>
					{/each}
				</div>
			</div>

			<!-- Right Column: Interactive Collaboration Selector -->
			<div class="lg:col-span-7">
				<div class="surface-card rounded-2xl p-6 sm:p-8">
					<h3 class="text-lg font-bold text-[var(--text)]">{section.scopeHeading}</h3>
					<p class="mt-1 text-sm text-[var(--text-muted)]">{section.scopePrompt}</p>

					<div class="mt-5 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label={section.scopeHeading}>
						{#each section.options as option (option.id)}
							{const isSelected = $derived(selectedOptionId === option.id)}
							<button
								type="button"
								role="radio"
								aria-checked={isSelected}
								onclick={() => (selectedOptionId = option.id)}
								class="flex flex-col items-start rounded-xl border p-4 text-start transition-colors {isSelected
									? 'border-[var(--accent)] bg-[var(--accent-soft)]'
									: 'border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)]'}"
							>
								<span class="text-sm font-bold text-[var(--text)]">{option.title}</span>
								<span class="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
									{option.description}
								</span>
								<span class="font-mono-tech mt-3 text-[10px] font-medium text-[var(--accent)]">
									{option.deliverables}
								</span>
							</button>
						{/each}
					</div>

					<div class="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
						<div class="text-xs text-[var(--text-muted)]">
							<span class="font-mono-tech font-semibold text-[var(--text)]">{selectedOption.title}</span>
						</div>

						<a
							href={mailtoHref}
							class="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-xs font-semibold text-[var(--accent-ink)] transition-transform hover:-translate-y-0.5 hover:bg-[var(--accent-strong)]"
						>
							<Send class="h-3.5 w-3.5" />
							<span>{section.sendBrief}</span>
						</a>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
