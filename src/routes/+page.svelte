<script lang="ts">
	import { CONTENT, PROFILE, type Locale } from '$lib/i18n/content';
	import { HERO_BG, STUDIO_BG, GRID_BG, MAWID_IMG, DELIVERY_IMG, NOOR_IMG, BEEKING_IMG, PORTRAIT_IMG } from '$lib/assets/images';

	let locale = $state<Locale>('en');
	const copy = $derived(CONTENT[locale]);
	const cases = $derived(copy.featured.cases.slice(0, 4));
	const extra = $derived(copy.featured.cases.slice(4));
	const display: Record<string, { en: string; ar: string; img: string; phone?: boolean }> = {
		'mawid': { en: 'Mawid', ar: 'موعد', img: MAWID_IMG },
		'delevery-platform': { en: 'Delivery Platform', ar: 'منصة التوصيل', img: DELIVERY_IMG, phone: true },
		'noor-quran': { en: 'Noor', ar: 'نور', img: NOOR_IMG },
		'beeking-etman-website': { en: 'Beeking Etman', ar: 'مملكة النحل عتمان الأصلي', img: BEEKING_IMG },
		'whatsapp-gateway': { en: 'WhatsApp Gateway', ar: 'بوابة واتساب', img: GRID_BG },
		'arabic-cs-library': { en: 'Arabic CS Library', ar: 'المكتبة العربية لعلوم الحاسوب', img: STUDIO_BG }
	};
	const T = {
		en: { brand: 'ZEYAD SLEEM', navWork: 'Work', navCap: 'Capabilities', navAbout: 'About', navContact: 'Contact', light: '☀ Light', dark: '☾ Dark', themeLabel: 'Toggle color theme', primary: 'Primary', skip: 'Skip to main content',
			avail: 'Available for select projects & roles', loc: 'Cairo, Egypt', name1: 'Zeyad', name2: 'Sleem', title: 'Systems & Full-Stack Engineer —', titleEm: 'Go backends, edge TypeScript, Arabic-first products.', sentence: 'Production systems, end to end — Go services, edge SvelteKit apps, Arabic-first products.', cta1: 'Start a conversation →', cta2: 'Selected work ↓', portraitAlt: 'Zeyad Sleem',
			metrics: [['75+', 'Public GitHub repos'], ['1,038', 'Contributions / past year'], ['18+', 'CS books translated to Arabic'], ['4', 'Production products below']],
			workEyebrow: '01 — Selected work', workH1: 'Built for', workH2: 'production', workP: 'Four shipped products. Real users, real tests.', live: 'Live site ↗', ext: '↗', arch: 'Architecture notes', challenge: 'The challenge', system: 'The system', decisions: 'Key decisions', close: 'Close', shot: 'product screenshot', liveProduct: 'live product',
			indexEyebrow: '02 — Systems & open source', indexH1: 'Also in', indexH2: 'the index', indexP: 'Infrastructure and open knowledge.',
			capEyebrow: '03 — Capabilities', capH1: 'The right tool,', capH2: 'held to standard', capP: 'Built to standard, not just to look good.',
			aboutEyebrow: '04 — About', aboutH1: 'Engineer first,', aboutH2: 'translator always', aboutP1: 'Systems & full-stack engineer in Cairo. Go services, edge SvelteKit products, native English/Arabic RTL.', aboutP2: 'Creator of the Arabic CS Library — 18+ CS books in Arabic.', facts: [['Cairo, Egypt', 'Based'], ['Go · TS', 'Core languages'], ['EN / AR', 'Native RTL craft']],
			contactEyebrow: '05 — Contact', contactH1: 'Let’s build', contactH2: 'something solid.', contactP: 'One email is enough to start.', emailMe: 'Email me →', copy: 'Copy email', copied: '✓ Copied', subject: 'Project inquiry — Zeyad Sleem',
			footer: '© 2026 Zeyad Sleem — Built with SvelteKit, TypeScript & care.', top: 'Back to top ↑' },
		ar: { brand: 'زياد سليم', navWork: 'الأعمال', navCap: 'القدرات', navAbout: 'نبذة', navContact: 'تواصل', light: '☀ فاتح', dark: '☾ غامق', themeLabel: 'تبديل المظهر', primary: 'التنقل الرئيسي', skip: 'تخطَّ إلى المحتوى الرئيسي',
			avail: 'متاح لمشاريع مختارة وفرص عمل', loc: 'القاهرة، مصر', name1: 'زياد', name2: 'سليم', title: 'مهندس أنظمة وبرمجيات متكاملة —', titleEm: 'خدمات Go، وتطبيقات TypeScript على الحافة، ومنتجات عربية أولًا.', sentence: 'أنظمة إنتاجية من البداية للنهاية — خدمات Go، وتطبيقات SvelteKit على الحافة، ومنتجات عربية أولًا.', cta1: 'ابدأ محادثة ←', cta2: 'أعمال مختارة ↓', portraitAlt: 'زياد سليم',
			metrics: [['+75', 'مستودعًا عامًا على GitHub'], ['1,038', 'مساهمة خلال العام الماضي'], ['+18', 'كتابًا في علوم الحاسوب بالعربية'], ['4', 'منتجات إنتاجية بالأسفل']],
			workEyebrow: '01 — أعمال مختارة', workH1: 'مبنية', workH2: 'للإنتاج الفعلي', workP: 'أربعة منتجات منشورة. مستخدمون حقيقيون واختبارات حقيقية.', live: 'الموقع الحي ↖', ext: '↖', arch: 'ملاحظات المعمارية', challenge: 'التحدي', system: 'النظام', decisions: 'أبرز القرارات', close: 'إغلاق', shot: 'لقطة من المنتج', liveProduct: 'منتج حي',
			indexEyebrow: '02 — الأنظمة والمصادر المفتوحة', indexH1: 'أيضًا في', indexH2: 'الفهرس', indexP: 'بنية تحتية ومعرفة مفتوحة.',
			capEyebrow: '03 — القدرات', capH1: 'الأداة المناسبة،', capH2: 'بمعايير صارمة', capP: 'مبنية بمعايير حقيقية، لا لمجرد الشكل.',
			aboutEyebrow: '04 — نبذة', aboutH1: 'مهندس أولًا،', aboutH2: 'ومترجم دائمًا', aboutP1: 'مهندس أنظمة وبرمجيات متكاملة في القاهرة. خدمات Go، ومنتجات SvelteKit على الحافة، ودعم أصيل للعربية واتجاه RTL.', aboutP2: 'صاحب المكتبة العربية لعلوم الحاسوب — أكثر من 18 كتابًا بالعربية.', facts: [['القاهرة، مصر', 'المقر'], ['Go · TS', 'اللغات الأساسية'], ['عربي / EN', 'إتقان أصيل لاتجاه RTL']],
			contactEyebrow: '05 — تواصل', contactH1: 'لنبنِ', contactH2: 'شيئًا متينًا.', contactP: 'رسالة واحدة تكفي للبدء.', emailMe: 'راسلني ←', copy: 'انسخ البريد', copied: '✓ تم النسخ', subject: 'استفسار عن مشروع — زياد سليم',
			footer: '© 2026 زياد سليم — بُني بـ SvelteKit وTypeScript وعناية.', top: 'العودة للأعلى ↑' }
	} as const;
	const t = $derived(T[locale]);
	const stack = ['Go', 'TypeScript', 'SvelteKit', 'Hono', 'Cloudflare D1', 'PostgreSQL', 'Drizzle', 'Better Auth', 'TanStack', 'Playwright', 'Tailwind v4', 'Nix'];
	let theme = $state('dark');
	let copied = $state(false);
	function toggleTheme() {
		theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.setAttribute('data-theme', theme);
		try { localStorage.setItem('zs_theme', theme); } catch {}
		const m = document.querySelector('meta[name="theme-color"]');
		if (m) m.setAttribute('content', theme === 'dark' ? '#060c18' : '#eceef1');
	}
	function setLocale(next: Locale) {
		locale = next;
		document.documentElement.lang = next;
		document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
		try { localStorage.setItem('zs_locale', next); } catch {}
	}
	async function copyEmail() {
		try { await navigator.clipboard.writeText(PROFILE.email); copied = true; setTimeout(() => (copied = false), 2000); } catch {}
	}
	$effect(() => {
		theme = document.documentElement.getAttribute('data-theme') ?? 'dark';
		locale = document.documentElement.lang === 'ar' ? 'ar' : 'en';
	});
</script>

<svelte:head>
	<title>{copy.meta.title}</title>
	<meta name="description" content={copy.meta.description} />
</svelte:head>
<a href="#main" class="skip-link">{t.skip}</a>
<header class="nav">
	<div class="wrap nav-in">
		<a class="brand" href="#top">{t.brand}<span>.</span></a>
		<nav class="nav-links" aria-label={t.primary}>
			<a href="#work">{t.navWork}</a><a href="#capabilities">{t.navCap}</a><a href="#about">{t.navAbout}</a><a href="#contact">{t.navContact}</a>
			<span class="lang-pill" role="group" aria-label="Language / اللغة"><button class:active={locale === 'ar'} onclick={() => setLocale('ar')} aria-pressed={locale === 'ar'}>عربي</button><button class:active={locale === 'en'} onclick={() => setLocale('en')} aria-pressed={locale === 'en'}>EN</button></span>
			<button class="theme-btn" onclick={toggleTheme} aria-label={t.themeLabel}>{theme === 'dark' ? t.light : t.dark}</button>
		</nav>
	</div>
</header>

<main id="main">
	<div class="hero" id="top">
		<img class="hero-bg" src={HERO_BG} alt="" aria-hidden="true" />
		<div class="hero-shade"></div>
		<div class="hero-grid">
			<div>
				<div class="hero-meta mono anim d1">
					<span><span class="dot">●</span> {t.avail}</span>
					<span>{t.loc}</span>
				</div>
				<h1 class="name display anim d2">{t.name1}<span class="thin">{t.name2}</span></h1>
				<p class="hero-title anim d3">{t.title} <em>{t.titleEm}</em></p>
				<p class="hero-sentence anim d4">{t.sentence}</p>
				<div class="hero-cta anim d5">
					<a class="btn btn-solid magnetic" href="#contact">{t.cta1}</a>
					<a class="btn btn-ghost magnetic" href="#work">{t.cta2}</a>
				</div>
			</div>
			<div class="portrait-col">
				<div class="portrait-frame-wrap"><div class="portrait-frame"><img class="portrait" src={PORTRAIT_IMG} alt={t.portraitAlt} width="1000" height="1000" /></div></div>
				<div class="portrait-tag"><b dir="ltr">@zeyadsleem</b><span dir="ltr">Go · TypeScript · SvelteKit</span></div>
			</div>
		</div>
		<div class="metrics">
			<div class="wrap metrics-in">
				{#each t.metrics as m}<div class="metric"><b>{m[0]}</b><span>{m[1]}</span></div>{/each}
			</div>
		</div>
	</div>

	<div class="marquee" dir="ltr" aria-hidden="true">
		<div class="marquee-track">
			{#each [...stack, ...stack] as s}<span>{s}</span><i>✦</i>{/each}
		</div>
	</div>

	<section id="work">
		<div class="wrap">
			<div class="sec-head" data-reveal>
				<div>
					<div class="mono eyebrow">{t.workEyebrow}</div>
					<h2 class="display">{t.workH1}<br />{t.workH2}</h2>
				</div>
				<p>{t.workP}</p>
			</div>
			{#each cases as c, i (c.id)}
				{@const d = display[c.id]}
				<article class="case" class:flip={i % 2 === 1} data-reveal>
					<div>
						<div class="mono case-num">{c.number} / {c.period} — {c.role}</div>
						<h3 class="display">{d[locale]}</h3>
						<p class="case-sub">{c.subtitle}</p>
						<p class="case-sum">{c.summary}</p>
						<div class="case-metrics">
							{#each c.metrics.slice(0, 3) as m}<div><b>{m.value}</b><span>{m.label}</span></div>{/each}
						</div>
						<div class="chips">{#each c.stack.slice(0, 5) as s}<span class="chip">{s}</span>{/each}</div>
						<div class="case-links">
							{#if c.liveUrl}<a class="live" href={c.liveUrl} target="_blank" rel="noreferrer">{t.live}</a>{/if}
							{#if c.repoUrl}<a href={c.repoUrl} target="_blank" rel="noreferrer">GitHub {t.ext}</a>{/if}
						</div>
						<button class="arch-btn" onclick={(e) => (e.currentTarget.nextElementSibling as HTMLDialogElement).showModal()}>{t.arch}</button>
						<dialog class="arch-dialog" aria-label="{d[locale]} — {t.arch}">
							<button class="arch-close" onclick={(e) => (e.currentTarget.closest('dialog') as HTMLDialogElement).close()} aria-label={t.close}>✕</button>
							<h3 class="display">{d[locale]}</h3>
							<h4>{t.challenge}</h4><p>{c.architecture.problem}</p>
							<h4>{t.system}</h4><p>{c.architecture.solution}</p>
							<h4>{t.decisions}</h4>
							<ul>{#each c.architecture.decisions.slice(0, 4) as p}<li>{p}</li>{/each}</ul>
						</dialog>
					</div>
					<div class="case-media" class:phone={d.phone}>
						<img src={d.img} alt="{d[locale]} — {t.shot}" loading="lazy" width="1280" height="800" />
						<span class="media-tag mono">{d[locale]} — {t.liveProduct}</span>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<section style="padding-top:0">
		<div class="wrap">
			<div class="sec-head" data-reveal>
				<div>
					<div class="mono eyebrow">{t.indexEyebrow}</div>
					<h2 class="display">{t.indexH1}<br />{t.indexH2}</h2>
				</div>
				<p>{t.indexP}</p>
			</div>
			{#each extra as c, i (c.id)}
				<a class="index-row" href={c.liveUrl ?? c.repoUrl} target="_blank" rel="noreferrer" data-reveal>
					<span class="mono case-num">{c.number}</span>
					<span>
						<h3 class="display">{display[c.id][locale]}</h3>
						<p>{c.summary}</p>
						<p class="mono" style="color:var(--faint);margin-top:.7rem">{c.metrics.map((m) => `${m.value} ${m.label}`).join('  ·  ')}</p>
					</span>
					<img class="index-thumb" src={i === 0 ? GRID_BG : STUDIO_BG} alt="" loading="lazy" width="640" height="400" />
				</a>
			{/each}
		</div>
	</section>

	<section id="capabilities" style="background:var(--bg2)">
		<div class="wrap">
			<div class="sec-head" data-reveal>
				<div>
					<div class="mono eyebrow">{t.capEyebrow}</div>
					<h2 class="display">{t.capH1}<br />{t.capH2}</h2>
				</div>
				<p>{t.capP}</p>
			</div>
			<div class="cap-grid">
				{#each copy.capabilities.domains as d, i (d.id)}
					<div class="cap" data-reveal>
						<div class="mono eyebrow">0{i + 1}</div>
						<h3>{d.title}</h3>
						<p class="tag">{d.tagline}</p>
						<ul>{#each d.items.slice(0, 3) as item}<li>{item}</li>{/each}</ul>
					</div>
				{/each}
			</div>
			<div class="principles" data-reveal>
				{#each copy.capabilities.principles as p (p.index)}
					<div class="principle"><span class="mono eyebrow">{p.index}</span><h4>{p.title}</h4><p>{p.description}</p></div>
				{/each}
			</div>
		</div>
	</section>

	<section id="about" class="about">
		<img class="about-bg" src={STUDIO_BG} alt="" aria-hidden="true" loading="lazy" />
		<div class="about-shade"></div>
		<div class="wrap about-grid">
			<div class="portrait-frame-wrap"><div class="portrait-frame"><img class="full" src={PORTRAIT_IMG} alt={t.portraitAlt} loading="lazy" width="1000" height="1000" /></div></div>
			<div data-reveal>
				<div class="mono eyebrow">{t.aboutEyebrow}</div>
				<h2 class="display">{t.aboutH1}<br />{t.aboutH2}</h2>
				<p>{t.aboutP1}</p>
				<p>{t.aboutP2}</p>
				<div class="about-facts">
					{#each t.facts as f}<div><b>{f[0]}</b><span>{f[1]}</span></div>{/each}
				</div>
			</div>
		</div>
	</section>

	<section id="contact" class="contact">
		<div class="wrap" data-reveal>
			<div class="mono eyebrow">{t.contactEyebrow}</div>
			<h2 class="display">{t.contactH1}<br /><em>{t.contactH2}</em></h2>
			<p>{t.contactP}</p>
			<div class="contact-actions">
				<a class="btn btn-solid magnetic" href="mailto:{PROFILE.email}?subject={encodeURIComponent(t.subject)}">{t.emailMe}</a>
				<button class="btn btn-ghost magnetic" onclick={copyEmail}>{copied ? t.copied : t.copy}</button>
				<a class="btn btn-ghost magnetic" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub {t.ext}</a>
				<a class="btn btn-ghost magnetic" href={PROFILE.x} target="_blank" rel="noreferrer">X / Twitter {t.ext}</a>
			</div>
			<p class="mono" dir="ltr" style="color:var(--faint)">{PROFILE.email}</p>
		</div>
	</section>
</main>

<footer>
	<div class="wrap foot-in">
		<span>{t.footer}</span>
		<span><a href="#top">{t.top}</a> · <a href={PROFILE.github} target="_blank" rel="noreferrer" dir="ltr">github.com/zeyadsleem</a></span>
	</div>
</footer>
