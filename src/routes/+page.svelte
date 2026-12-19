<script lang="ts">
	import { CONTENT, PROFILE } from '$lib/i18n/content';
	import { HERO_BG, STUDIO_BG, GRID_BG, MAWID_IMG, DELIVERY_IMG, NOOR_IMG, BEEKING_IMG, PORTRAIT_IMG } from '$lib/assets/images';

	const en = CONTENT.en;
	const cases = en.featured.cases.slice(0, 4);
	const extra = en.featured.cases.slice(4);
	const display: Record<string, { name: string; ar: string; img: string; phone?: boolean }> = {
		'mawid': { name: 'Mawid', ar: 'موعد', img: MAWID_IMG },
		'delevery-platform': { name: 'Delivery', ar: 'منصة التوصيل', img: DELIVERY_IMG, phone: true },
		'noor-quran': { name: 'Noor', ar: 'نور', img: NOOR_IMG },
		'beeking-etman-website': { name: 'Beeking', ar: 'مملكة النحل', img: BEEKING_IMG }
	};
	const stack = ['Go','TypeScript','SvelteKit','Hono','Cloudflare D1','PostgreSQL','Drizzle','Better Auth','TanStack','Playwright','Tailwind v4','Nix'];
	let theme = $state('dark');
	let copied = $state(false);
	function toggleTheme() {
		theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.setAttribute('data-theme', theme);
		try { localStorage.setItem('zs_theme', theme); } catch {}
		const m = document.querySelector('meta[name="theme-color"]');
		if (m) m.setAttribute('content', theme === 'dark' ? '#060c18' : '#eceef1');
	}
	async function copyEmail() {
		try { await navigator.clipboard.writeText(PROFILE.email); copied = true; setTimeout(() => (copied = false), 2000); } catch {}
	}
	$effect(() => { theme = document.documentElement.getAttribute('data-theme') ?? 'dark'; });
</script>

<header class="nav">
	<div class="wrap nav-in">
		<a class="brand" href="#top">ZEYAD SLEEM<span>.</span></a>
		<nav class="nav-links" aria-label="Primary">
			<a href="#work">Work</a><a href="#capabilities">Capabilities</a><a href="#about">About</a><a href="#contact">Contact</a>
			<button class="theme-btn" onclick={toggleTheme} aria-label="Toggle color theme">{theme === 'dark' ? '☀ Light' : '☾ Dark'}</button>
		</nav>
	</div>
</header>

<main id="main">
	<!-- HERO -->
	<div class="hero" id="top">
		<img class="hero-bg" src={HERO_BG} alt="" aria-hidden="true" />
		<div class="hero-shade"></div>
		<div class="hero-grid">
			<div>
				<div class="hero-meta mono anim d1">
					<span><span class="dot">●</span> Available for select projects & roles</span>
					<span>Cairo, EG — Africa/Cairo</span>
					<span class="ar" style="letter-spacing:0">زياد سليم</span>
				</div>
				<h1 class="name display anim d2">Zeyad<span class="thin">Sleem</span></h1>
				<p class="hero-title anim d3">Systems &amp; Full-Stack Engineer — <em>Go backends, edge TypeScript, Arabic-first products.</em></p>
				<p class="hero-sentence anim d4">I design and ship production systems end to end: multi-tenant Go services, type-safe SvelteKit apps on Cloudflare’s edge, and open Arabic computer-science infrastructure.</p>
				<div class="hero-cta anim d5">
					<a class="btn btn-solid magnetic" href="#contact">Start a conversation →</a>
					<a class="btn btn-ghost magnetic" href="#work">Selected work ↓</a>
				</div>
			</div>
			<div class="portrait-col">
				<div class="portrait-frame"><div class="portrait-frame-in"><img class="portrait" src={PORTRAIT_IMG} alt="Zeyad Sleem" width="900" height="900" /></div></div>
				<div class="portrait-tag"><b>@zeyadsleem</b><span>Go · TypeScript · SvelteKit</span></div>
			</div>
		</div>
		<div class="metrics">
			<div class="wrap metrics-in">
				<div class="metric"><b>75+</b><span>Public GitHub repos</span></div>
				<div class="metric"><b>1,038</b><span>Contributions / past year</span></div>
				<div class="metric"><b>18+</b><span>CS books translated to Arabic</span></div>
				<div class="metric"><b>4</b><span>Production products below</span></div>
			</div>
		</div>
	</div>

	<div class="marquee" aria-hidden="true">
		<div class="marquee-track">
			{#each [...stack, ...stack] as s}<span>{s}</span><i>✦</i>{/each}
		</div>
	</div>

	<!-- SELECTED WORK -->
	<section id="work">
		<div class="wrap">
			<div class="sec-head" data-reveal>
				<div>
					<div class="mono eyebrow">01 — Selected work</div>
					<h2 class="display">Built for<br />production</h2>
				</div>
				<p>Four shipped products with real users, real money guards, and test suites to prove it. Open any architecture note for the engineering underneath.</p>
			</div>

			{#each cases as c, i (c.id)}
				{@const d = display[c.id]}
				<article class="case" class:flip={i % 2 === 1} data-reveal>
					<div>
						<div class="mono case-num">{c.number} / {c.period} — {c.role}</div>
						<h3 class="display">{d.name} <span class="ar-name ar">{d.ar}</span></h3>
						<p class="case-sub">{c.subtitle}</p>
						<p class="case-sum">{c.summary}</p>
						<div class="case-metrics">
							{#each c.metrics as m}<div><b>{m.value}</b><span>{m.label}</span></div>{/each}
						</div>
						<div class="chips">{#each c.stack as s}<span class="chip">{s}</span>{/each}</div>
						<div class="case-links">
							{#if c.liveUrl}<a class="live" href={c.liveUrl} target="_blank" rel="noreferrer">Live site ↗</a>{/if}
							{#if c.repoUrl}<a href={c.repoUrl} target="_blank" rel="noreferrer">GitHub ↗</a>{/if}
						</div>
						<details class="arch">
							<summary>Architecture notes</summary>
							<h4>The challenge</h4><p>{c.architecture.problem}</p>
							<h4>The system</h4><p>{c.architecture.solution}</p>
							<h4>Data flow</h4>
							<ul>{#each c.architecture.pipeline as p}<li>{p}</li>{/each}</ul>
							<h4>Key decisions</h4>
							<ul>{#each c.architecture.decisions as p}<li>{p}</li>{/each}</ul>
						</details>
					</div>
					<div class="case-media" class:phone={d.phone}>
						<img src={d.img} alt="{d.name} product screenshot" loading="lazy" />
						<span class="media-tag mono">{d.name} — live product</span>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<!-- SYSTEMS & OPEN SOURCE INDEX -->
	<section style="padding-top:0">
		<div class="wrap">
			<div class="sec-head" data-reveal>
				<div>
					<div class="mono eyebrow">02 — Systems & open source</div>
					<h2 class="display">Also in<br />the index</h2>
				</div>
				<p>Infrastructure and open knowledge: a privacy-first Go gateway, and the Arabic CS Library used by readers across the region.</p>
			</div>
			{#each extra as c, i (c.id)}
				<a class="index-row" href={c.liveUrl ?? c.repoUrl} target="_blank" rel="noreferrer" data-reveal>
					<span class="mono case-num">{c.number}</span>
					<span>
						<h3 class="display">{c.id === 'whatsapp-gateway' ? 'WhatsApp Gateway' : 'Arabic CS Library'} {#if c.id === 'arabic-cs-library'}<span class="ar" style="color:var(--accent);text-transform:none">المكتبة العربية</span>{/if}</h3>
						<p>{c.summary}</p>
						<p class="mono" style="color:var(--faint);margin-top:.7rem">{c.metrics.map((m) => `${m.value} ${m.label}`).join('  ·  ')}</p>
					</span>
					<img class="index-thumb" src={i === 0 ? GRID_BG : STUDIO_BG} alt="" loading="lazy" />
				</a>
			{/each}
		</div>
	</section>

	<!-- CAPABILITIES -->
	<section id="capabilities" style="background:var(--bg2)">
		<div class="wrap">
			<div class="sec-head" data-reveal>
				<div>
					<div class="mono eyebrow">03 — Capabilities</div>
					<h2 class="display">The right tool,<br />held to standard</h2>
				</div>
				<p>Failure modes, schema design, and keyboard accessibility matter as much as visual polish.</p>
			</div>
			<div class="cap-grid">
				{#each en.capabilities.domains as d, i (d.id)}
					<div class="cap" data-reveal>
						<div class="mono eyebrow">0{i + 1}</div>
						<h3>{d.title}</h3>
						<p class="tag">{d.tagline}</p>
						<ul>{#each d.items as item}<li>{item}</li>{/each}</ul>
					</div>
				{/each}
			</div>
			<div class="principles" data-reveal>
				{#each en.capabilities.principles as p (p.index)}
					<div class="principle"><span class="mono eyebrow">{p.index}</span><h4>{p.title}</h4><p>{p.description}</p></div>
				{/each}
			</div>
		</div>
	</section>

	<!-- ABOUT -->
	<section id="about" class="about">
		<img class="about-bg" src={STUDIO_BG} alt="" aria-hidden="true" loading="lazy" />
		<div class="about-shade"></div>
		<div class="wrap about-grid">
			<div class="portrait-frame about-frame"><div class="portrait-frame-in"><img class="full" src={PORTRAIT_IMG} alt="Zeyad Sleem" loading="lazy" width="900" height="900" /></div></div>
			<div data-reveal>
				<div class="mono eyebrow">04 — About</div>
				<h2 class="display">Engineer first,<br />translator always</h2>
				<p>I’m Zeyad Sleem, a systems and full-stack engineer in Cairo. I build Go services that respect privacy by design, SvelteKit products that run at the edge, and interfaces that feel native in both English and Arabic RTL.</p>
				<p>Alongside client and product work, I created the Arabic CS Library — complete Arabic editions of 18+ foundational computer-science books and courses, so the next engineer can learn in their own language.</p>
				<div class="about-facts">
					<div><b>Cairo, EG</b><span>Based</span></div>
					<div><b>Go · TS</b><span>Core languages</span></div>
					<div><b>EN / عربي</b><span>Native RTL craft</span></div>
				</div>
			</div>
		</div>
	</section>

	<!-- CONTACT -->
	<section id="contact" class="contact">
		<div class="wrap" data-reveal>
			<div class="mono eyebrow">05 — Contact</div>
			<h2 class="display">Let’s build<br /><em>something solid.</em></h2>
			<p>Launching a product, hardening a Go backend, or building a fast bilingual web experience? One email is enough to start.</p>
			<div class="contact-actions">
				<a class="btn btn-solid magnetic" href="mailto:{PROFILE.email}?subject=Project%20inquiry%20—%20Zeyad%20Sleem">Email me →</a>
				<button class="btn btn-ghost magnetic" onclick={copyEmail}>{copied ? '✓ Copied' : 'Copy email'}</button>
				<a class="btn btn-ghost magnetic" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub ↗</a>
				<a class="btn btn-ghost magnetic" href={PROFILE.x} target="_blank" rel="noreferrer">X / Twitter ↗</a>
			</div>
			<p class="mono" style="color:var(--faint)">{PROFILE.email}</p>
		</div>
	</section>
</main>

<footer>
	<div class="wrap foot-in">
		<span>© 2026 Zeyad Sleem · <span class="ar">زياد سليم</span> — Built with SvelteKit, TypeScript &amp; care.</span>
		<span><a href="#top">Back to top ↑</a> · <a href={PROFILE.github} target="_blank" rel="noreferrer">github.com/zeyadsleem</a></span>
	</div>
</footer>
