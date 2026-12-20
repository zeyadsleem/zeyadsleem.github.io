<script lang="ts">
	import { PROFILE, type Locale } from '$lib/i18n/content';
	import { HERO_BG, STUDIO_BG, MAWID_IMG, MAWID_MOBILE_IMG, DELIVERY_IMG, DELIVERY_MOBILE_IMG, NOOR_IMG, NOOR_MOBILE_IMG, BEEKING_IMG, BEEKING_MOBILE_IMG, PORTRAIT_IMG, MAWID_EN_IMG, MAWID_EN_MOBILE_IMG, DELIVERY_EN_IMG, DELIVERY_EN_MOBILE_IMG, NOOR_EN_IMG, NOOR_EN_MOBILE_IMG, BEEKING_EN_IMG, BEEKING_EN_MOBILE_IMG } from '$lib/assets/images';

	let locale = $state<Locale>('en');
	const T = {
		en: { brand: 'ZEYAD SLEEM', navWork: 'Work', navCap: 'What I build', navAbout: 'About', navContact: 'Contact', light: '☀ Light', dark: '☾ Dark', themeLabel: 'Toggle color theme', primary: 'Primary', skip: 'Skip to main content',
			avail: 'Available for select projects & roles', loc: 'Cairo, Egypt', name1: 'Zeyad', name2: 'Sleem', title: 'Software Engineer —', titleEm: 'I build complete web platforms, from idea to launch.', sentence: 'Booking platforms, online stores, operations systems and dashboards — in Arabic and English, from the first screen to launch and follow-up.', cta1: 'Start a conversation →', cta2: 'Selected work ↓', portraitAlt: 'Zeyad Sleem', portraitRole: 'Software Engineer',
			metrics: [['4', 'Live products below'], ['192', 'Products in a running store'], ['18+', 'CS books in Arabic'], ['75+', 'Public projects']],
			marquee: ['Booking & payments', 'Online stores', 'Dashboards', 'Operations systems', 'Arabic + English', 'Launch & follow-up'],
			workEyebrow: '01 — Selected work', workH1: 'Real products,', workH2: 'live today', workP: 'Open any of them and try it yourself.', live: 'Open live site ↗', code: 'Source code', details: 'What was built', challenge: 'The problem', system: 'What I built', results: 'The result', close: 'Close', shot: 'screenshot',
			moreEyebrow: '02 — More work', moreH: 'Also running',
			capEyebrow: '03 — What I build', capH1: 'One engineer,', capH2: 'the whole product', capP: 'You deal with one person from idea to launch.',
			aboutEyebrow: '04 — About', aboutH1: 'I build it,', aboutH2: 'I stand behind it', aboutP1: 'Software engineer in Cairo. I build complete web platforms for clinics, stores, teachers and operations teams — Arabic-first, with English when needed.', aboutP2: 'I also run the Arabic CS Library: 18+ computer science books, free in Arabic.', facts: [['Cairo, Egypt', 'Based'], ['Arabic + English', 'Both directions, native'], ['Idea → launch', 'One owner, end to end']],
			contactEyebrow: '05 — Contact', contactH1: 'Have a project?', contactH2: 'Let’s talk.', contactP: 'One message is enough to start. Tell me what you want to build.', emailMe: 'Email me →', copy: 'Copy email', copied: '✓ Copied', subject: 'Project inquiry — Zeyad Sleem',
			footer: '© 2026 Zeyad Sleem — Software Engineer, Cairo.', top: 'Back to top ↑' },
		ar: { brand: 'زياد سليم', navWork: 'الأعمال', navCap: 'ماذا أبني', navAbout: 'نبذة', navContact: 'تواصل', light: '☀ فاتح', dark: '☾ غامق', themeLabel: 'تبديل المظهر', primary: 'التنقل الرئيسي', skip: 'تخطَّ إلى المحتوى الرئيسي',
			avail: 'متاح لمشاريع مختارة وفرص عمل', loc: 'القاهرة، مصر', name1: 'زياد', name2: 'سليم', title: 'مهندس برمجيات —', titleEm: 'أبني منصات ويب متكاملة من الفكرة للإطلاق.', sentence: 'منصات حجز ومتاجر إلكترونية وأنظمة تشغيل ولوحات تحكم — بالعربي والإنجليزي، من أول شاشة لحد الإطلاق والمتابعة.', cta1: 'ابدأ محادثة ←', cta2: 'أعمال مختارة ↓', portraitAlt: 'زياد سليم', portraitRole: 'مهندس برمجيات',
			metrics: [['4', 'منتجات حية بالأسفل'], ['192', 'منتجًا في متجر شغال'], ['+18', 'كتابًا في علوم الحاسوب بالعربية'], ['+75', 'مشروعًا عامًا']],
			marquee: ['حجز ومدفوعات', 'متاجر إلكترونية', 'لوحات تحكم', 'أنظمة تشغيل', 'عربي + إنجليزي', 'إطلاق ومتابعة'],
			workEyebrow: '01 — أعمال مختارة', workH1: 'منتجات حقيقية،', workH2: 'شغالة النهارده', workP: 'افتح أي واحد وجرّبه بنفسك.', live: 'افتح الموقع الحي ↖', code: 'الكود', details: 'إيه اللي اتبنى', challenge: 'المشكلة', system: 'اللي بنيته', results: 'النتيجة', close: 'إغلاق', shot: 'لقطة من المنتج',
			moreEyebrow: '02 — أعمال أخرى', moreH: 'وشغال كمان',
			capEyebrow: '03 — ماذا أبني', capH1: 'مهندس واحد،', capH2: 'المنتج كله', capP: 'بتتعامل مع شخص واحد من الفكرة للإطلاق.',
			aboutEyebrow: '04 — نبذة', aboutH1: 'أنا ببنيه،', aboutH2: 'وأنا مسؤول عنه', aboutP1: 'مهندس برمجيات في القاهرة. ببني منصات ويب متكاملة لعيادات ومتاجر ومعلمين وفرق تشغيل — عربي أولًا، وإنجليزي عند الحاجة.', aboutP2: 'وكمان بدير المكتبة العربية لعلوم الحاسوب: أكثر من 18 كتابًا، مجانًا بالعربية.', facts: [['القاهرة، مصر', 'المقر'], ['عربي + إنجليزي', 'الاتجاهين بإتقان'], ['فكرة ← إطلاق', 'مسؤول واحد للنهاية']],
			contactEyebrow: '05 — تواصل', contactH1: 'عندك مشروع؟', contactH2: 'خلينا نتكلم.', contactP: 'رسالة واحدة تكفي للبدء. قولي عايز تبني إيه.', emailMe: 'راسلني ←', copy: 'انسخ البريد', copied: '✓ تم النسخ', subject: 'استفسار عن مشروع — زياد سليم',
			footer: '© 2026 زياد سليم — مهندس برمجيات، القاهرة.', top: 'العودة للأعلى ↑' }
	} as const;
	const t = $derived(T[locale]);

	type Project = {
		id: string; num: string; img: Record<Locale, string>; imgMobile: Record<Locale, string>; live: string; repo: string;
		name: Record<Locale, string>; tag: Record<Locale, string>; sum: Record<Locale, string>;
		points: Record<Locale, string[]>; metrics: Record<Locale, [string, string][]>;
		problem: Record<Locale, string>; built: Record<Locale, string>; result: Record<Locale, string>;
	};
	const projects: Project[] = [
		{ id: 'mawid', num: '01', img: { ar: MAWID_IMG, en: MAWID_EN_IMG }, imgMobile: { ar: MAWID_MOBILE_IMG, en: MAWID_EN_MOBILE_IMG }, live: 'https://mawid-site-prod-skiiizxy5wsdjfxi.zeyadsleem1.workers.dev', repo: 'https://github.com/zeyadsleem/mawid-ai',
			name: { en: 'Mawid', ar: 'موعد' },
			tag: { en: 'Booking + client management for clinics & salons', ar: 'حجز وإدارة عملاء للعيادات والصالونات' },
			sum: { en: 'Clients book themselves online, an AI receptionist answers and books for them, and the business runs appointments and clients from one dashboard.', ar: 'العميل بيحجز بنفسه أونلاين، وموظف استقبال ذكي بيرد وبيحجز له، وصاحب الشغل بيدير المواعيد والعملاء من لوحة واحدة.' },
			points: { en: ['Online booking, no double-bookings', 'AI receptionist', 'Client records & reminders'], ar: ['حجز أونلاين من غير تعارض', 'موظف استقبال ذكي', 'ملفات عملاء وتذكيرات'] },
			metrics: { en: [['0', 'Double-bookings'], ['24/7', 'AI reception'], ['AR + EN', 'Both languages']], ar: [['0', 'حجز مكرر'], ['24/7', 'استقبال ذكي'], ['عربي + EN', 'اللغتين']] },
			problem: { en: 'Clinics and salons lose bookings to phone tag and no-shows, and most booking tools ignore Arabic.', ar: 'العيادات والصالونات بتخسر حجوزات بسبب التليفونات وعدم الحضور، وأغلب أدوات الحجز بتتجاهل العربي.' },
			built: { en: 'A public booking page with real availability, an AI receptionist that answers from the business’s own data and creates bookings, plus a full dashboard for appointments, clients, services and staff.', ar: 'صفحة حجز عامة بمواعيد حقيقية، وموظف استقبال ذكي بيرد من بيانات الشغل نفسه وبيعمل الحجز، ولوحة كاملة للمواعيد والعملاء والخدمات والفريق.' },
			result: { en: 'Live today with a public demo anyone can try. Conflicting bookings are rejected automatically.', ar: 'شغال النهارده وله نسخة تجريبية عامة أي حد يقدر يجرّبها. الحجز المتعارض بيترفض تلقائيًا.' } },
		{ id: 'delivery', num: '02', img: { ar: DELIVERY_IMG, en: DELIVERY_EN_IMG }, imgMobile: { ar: DELIVERY_MOBILE_IMG, en: DELIVERY_EN_MOBILE_IMG }, live: 'https://deleveryplatform-site-prod-admdupw26y2cf2au.zeyadsleem1.workers.dev', repo: 'https://github.com/zeyadsleem/delevery-platform',
			name: { en: 'Delivery Platform', ar: 'منصة التوصيل' },
			tag: { en: 'Shipments, couriers & money — one operations system', ar: 'شحنات ومندوبين وفلوس — نظام تشغيل واحد' },
			sum: { en: 'Dispatch, courier app, merchant settlements and a money ledger where every movement is recorded and corrections are transparent.', ar: 'توزيع شحنات، تطبيق مندوب، تسويات تجار، ودفتر فلوس كل حركة فيه مسجلة والتصحيح فيه شفاف.' },
			points: { en: ['Courier app, works offline', 'Settlements & ledger', 'Every money move audited'], ar: ['تطبيق مندوب يشتغل أوفلاين', 'تسويات ودفتر حسابات', 'كل حركة فلوس موثقة'] },
			metrics: { en: [['75/75', 'Unit tests'], ['59/59', 'Browser tests'], ['29', 'Screens, phone-ready']], ar: [['75/75', 'اختبار وحدة'], ['59/59', 'اختبار متصفح'], ['29', 'شاشة جاهزة للموبايل']] },
			problem: { en: 'Delivery money is where systems break: two people posting against the same cash at once, and no record of who did what.', ar: 'فلوس التوصيل هي نقطة كسر الأنظمة: اتنين بيخصموا من نفس العهدة في نفس اللحظة، ومفيش سجل مين عمل إيه.' },
			built: { en: 'Guards inside every money write so the losing request writes nothing, an audit record saved with each movement, corrections by reversal instead of editing, and an offline courier app.', ar: 'حماية جوه كل عملية فلوس فالطلب الخاسر ما بيكتبش حاجة، وسجل تدقيق بيتحفظ مع كل حركة، وتصحيح بالعكس بدل التعديل، وتطبيق مندوب يشتغل من غير نت.' },
			result: { en: 'All gates green: 75 unit tests, 59 browser tests, and 145 responsive checks across 29 screens.', ar: 'كل الفحوصات خضراء: 75 اختبار وحدة و59 اختبار متصفح و145 فحص ريسبونسيف على 29 شاشة.' } },
		{ id: 'noor', num: '03', img: { ar: NOOR_IMG, en: NOOR_EN_IMG }, imgMobile: { ar: NOOR_MOBILE_IMG, en: NOOR_EN_MOBILE_IMG }, live: 'https://noor-site-prod-opughpuwy6b5lt74.zeyadsleem1.workers.dev', repo: 'https://github.com/zeyadsleem/noor-quran',
			name: { en: 'Noor', ar: 'نور' },
			tag: { en: 'Quran teaching platform with self-booking', ar: 'منصة تعليم قرآن بحجز ذاتي' },
			sum: { en: 'Clear packages in Egyptian pounds, lessons booked in the student’s own timezone, and a memorization plan with daily progress.', ar: 'باقات واضحة بالجنيه المصري، وحصص بتتحجز بتوقيت الطالب نفسه، وخطة حفظ بمتابعة يومية.' },
			points: { en: ['Transparent EGP pricing', 'Book in your timezone', 'Daily wird & progress map'], ar: ['أسعار واضحة بالجنيه', 'احجز بتوقيت بلدك', 'ورد يومي وخريطة تقدم'] },
			metrics: { en: [['EGP', 'Clear pricing'], ['30', 'Juz progress map'], ['1', 'Teacher, personally']], ar: [['جنيه', 'أسعار واضحة'], ['30', 'جزء في خريطة التقدم'], ['1', 'معلم واحد بنفسه']] },
			problem: { en: 'Quran teaching usually sells over chat with hidden prices and manual scheduling. Students can’t see a plan or book themselves.', ar: 'تعليم القرآن غالبًا بيتباع في الشات بأسعار مخفية وجدولة يدوية. الطالب مش شايف خطة ولا يقدر يحجز بنفسه.' },
			built: { en: 'A complete platform for Sheikh Mohamed El Komy: tracks, a daily memorization plan, individual and group packages, live circles, and student/teacher dashboards.', ar: 'منصة كاملة للشيخ محمد الكومي: مسارات، خطة حفظ يومية، باقات فردية وجماعية، حلقات مباشرة، ولوحات للطالب والمعلم.' },
			result: { en: 'Live with real booking, package balances, and a progress board students actually follow.', ar: 'شغالة بحجز حقيقي وأرصدة باقات ولوحة تقدم الطالب بيتبعها فعلًا.' } },
		{ id: 'beeking', num: '04', img: { ar: BEEKING_IMG, en: BEEKING_EN_IMG }, imgMobile: { ar: BEEKING_MOBILE_IMG, en: BEEKING_EN_MOBILE_IMG }, live: 'https://beeking-etman-website.pages.dev/', repo: 'https://github.com/zeyadsleem/beeking-etman-website',
			name: { en: 'Beeking Etman', ar: 'مملكة النحل عتمان الأصلي' },
			tag: { en: 'A running honey store, Arabic-first', ar: 'متجر عسل شغال، عربي أولًا' },
			sum: { en: 'A real store with 192 products, cart and checkout, in Arabic and English — redesigned simple, fast, and phone-first.', ar: 'متجر حقيقي بـ192 منتجًا وسلة ودفع، بالعربي والإنجليزي — اتعاد تصميمه بسيط وسريع وللموبايل أولًا.' },
			points: { en: ['192 products, real photos', 'Cart & checkout', 'Light + dark, AR + EN'], ar: ['192 منتجًا بصور حقيقية', 'سلة وإتمام شراء', 'فاتح وغامق، عربي وإنجليزي'] },
			metrics: { en: [['192', 'Products'], ['602', 'Server tests'], ['CI/CD', 'Auto-deploy green']], ar: [['192', 'منتجًا'], ['602', 'اختبار خادم'], ['نشر تلقائي', 'أخضر دايمًا']] },
			problem: { en: 'The old store buried products under a heavy 3D intro — visitors scrolled three screens before seeing a price.', ar: 'المتجر القديم كان دافن المنتجات تحت مقدمة ثلاثية الأبعاد تقيلة — الزائر بيعدّي ثلاث شاشات قبل ما يشوف سعر.' },
			built: { en: 'A clean storefront: product first, honest photos for every item, a cart that counts product types correctly, and automated tests and deployment.', ar: 'واجهة متجر نضيفة: المنتج أولًا، صورة معبّرة لكل صنف، سلة بتعدّ الأنواع صح، واختبارات ونشر تلقائي.' },
			result: { en: 'Live store, green pipeline, and a design the owner can actually sell from.', ar: 'متجر حي وخط نشر أخضر وتصميم صاحب الشغل يقدر يبيع منه فعلًا.' } }
	];
	const more = [
		{ href: 'https://github.com/zeyadsleem/whatsapp-gateway', name: { en: 'WhatsApp Gateway for Shops', ar: 'بوابة واتساب للمتاجر' }, sum: { en: 'Order and booking notifications for 50–100+ shops from one service — message bodies are never stored.', ar: 'إشعارات طلبات وحجوزات لـ50–100+ متجر من خدمة واحدة — ونصوص الرسائل ما بتتخزنش أبدًا.' } },
		{ href: 'https://zeyadsleem.github.io/arabic-cs-library/', name: { en: 'Arabic CS Library', ar: 'المكتبة العربية لعلوم الحاسوب' }, sum: { en: '18+ foundational computer science books, complete in Arabic, free for every reader.', ar: 'أكثر من 18 كتابًا أساسيًا في علوم الحاسوب، كاملة بالعربية ومجانية لكل قارئ.' } }
	];
	const caps = [
		{ title: { en: 'Booking & payments', ar: 'حجز ومدفوعات' }, tag: { en: 'Clients book and pay without calling you.', ar: 'العميل بيحجز وبيدفع من غير ما يتصل بيك.' }, items: { en: ['Online booking & calendars', 'Packages, balances & refunds', 'Reminders that reduce no-shows'], ar: ['حجز أونلاين وتقاويم', 'باقات وأرصدة واسترداد', 'تذكيرات تقلل عدم الحضور'] } },
		{ title: { en: 'Online stores', ar: 'متاجر إلكترونية' }, tag: { en: 'A store that sells from the phone first.', ar: 'متجر بيبيع من الموبايل أولًا.' }, items: { en: ['Catalog, cart & checkout', 'Arabic + English storefront', 'Orders you can follow up'], ar: ['كتالوج وسلة وإتمام شراء', 'واجهة عربي وإنجليزي', 'طلبات تقدر تتابعها'] } },
		{ title: { en: 'Operations & dashboards', ar: 'تشغيل ولوحات تحكم' }, tag: { en: 'Your team’s day, organized in one place.', ar: 'يوم فريقك كله منظم في مكان واحد.' }, items: { en: ['Roles for every team member', 'Money records with audit trail', 'Reports you can trust'], ar: ['صلاحيات لكل فرد في الفريق', 'سجلات فلوس موثقة', 'تقارير تقدر تثق فيها'] } },
		{ title: { en: 'Launch & follow-up', ar: 'إطلاق ومتابعة' }, tag: { en: 'Shipped, tested, and watched after launch.', ar: 'بيتنشر وبيتختبر وبيتتابع بعد الإطلاق.' }, items: { en: ['Tested on real phone sizes', 'Light & dark, both polished', 'Fixes after launch, not excuses'], ar: ['مختبر على مقاسات موبايل حقيقية', 'فاتح وغامق، الاتنين متقنين', 'إصلاحات بعد الإطلاق مش أعذار'] } }
	];
	const principles = [
		{ title: { en: 'Money is guarded', ar: 'الفلوس محمية' }, sum: { en: 'Every payment and balance move is checked where it’s written and recorded with it.', ar: 'كل دفعة وحركة رصيد بتتفحص مكان ما بتتكتب وبتتسجل معاها.' } },
		{ title: { en: 'Tested, not hoped', ar: 'مختبر مش مأمول' }, sum: { en: 'Automated tests and phone-size checks before anything reaches your customers.', ar: 'اختبارات تلقائية وفحص على مقاسات الموبايل قبل ما أي حاجة توصل لعملائك.' } },
		{ title: { en: 'Arabic is native', ar: 'العربي أصيل' }, sum: { en: 'Right-to-left done properly — layout, numbers, and type — not a flipped afterthought.', ar: 'اتجاه يمين لشمال معمول صح — تخطيط وأرقام وخطوط — مش قلب شكلي.' } },
		{ title: { en: 'One owner', ar: 'مسؤول واحد' }, sum: { en: 'You talk to the person building it. Decisions and fixes don’t get lost between teams.', ar: 'بتكلم اللي بيبني بنفسه. القرارات والإصلاحات ما بتضيعش بين فرق.' } }
	];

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
		document.title = next === 'ar' ? 'زياد سليم — مهندس برمجيات' : 'Zeyad Sleem — Software Engineer';
		try { localStorage.setItem('zs_locale', next); } catch {}
	}
	// Isolate numeric tokens (192, 18+, 75/75, 50–100+) so bidi reordering
	// never moves signs or slashes inside Arabic text.
	function nums(s: string): string {
		return s
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/(\+?\d[\d.,]*(?:\s?[–—/-]\s?\+?\d[\d.,]*)?\+?%?)/g, '<bdi class="num">$1</bdi>');
	}
	const isNum = (s: string) => /^[\d+/%–—.,-]+$/.test(s);
	async function copyEmail() {
		try { await navigator.clipboard.writeText(PROFILE.email); copied = true; setTimeout(() => (copied = false), 2000); } catch {}
	}
	$effect(() => {
		theme = document.documentElement.getAttribute('data-theme') ?? 'dark';
		locale = document.documentElement.lang === 'ar' ? 'ar' : 'en';
	});
</script>

<svelte:head>
	<title>{locale === 'ar' ? 'زياد سليم — مهندس برمجيات' : 'Zeyad Sleem — Software Engineer'}</title>
	<meta name="description" content={locale === 'ar' ? 'مهندس برمجيات أبني منصات ويب متكاملة من الفكرة للإطلاق: حجز ومدفوعات، متاجر إلكترونية، أنظمة تشغيل ولوحات تحكم، بالعربي والإنجليزي.' : 'Software engineer building complete web platforms from idea to launch: booking and payments, online stores, operations systems and dashboards, in Arabic and English.'} />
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
				<div class="portrait-tag"><b dir="ltr">@zeyadsleem</b><span>{t.portraitRole}</span></div>
			</div>
		</div>
		<div class="metrics">
			<div class="wrap metrics-in">
				{#each t.metrics as m}<div class="metric"><b class:num={isNum(m[0])}>{m[0]}</b><span>{m[1]}</span></div>{/each}
			</div>
		</div>
	</div>

	<div class="marquee" aria-hidden="true">
		<div class="marquee-track">
			{#each [...t.marquee, ...t.marquee] as s}<span>{s}</span><i>✦</i>{/each}
		</div>
	</div>

	<section id="work" class="work-sec">
		<div class="wrap">
			<div class="sec-head" data-reveal>
				<div>
					<div class="mono eyebrow">{@html nums(t.workEyebrow)}</div>
					<h2 class="display">{t.workH1}<br />{t.workH2}</h2>
				</div>
				<p>{t.workP}</p>
			</div>
			<div class="work-list">
				{#each projects as p, i (p.id)}
					<article class="work-card" class:flip={i % 2 === 1} data-reveal>
						<a class="work-media" href={p.live} target="_blank" rel="noreferrer" aria-label="{p.name[locale]} — {t.live}">
							<span class="browser-bar" aria-hidden="true"><i></i><i></i><i></i></span>
							<picture>
								<source media="(max-width: 760px)" srcset={p.imgMobile[locale]} />
								<img src={p.img[locale]} alt="{p.name[locale]} — {t.shot}" loading="lazy" width="1280" height="800" />
							</picture>
							<span class="media-tag mono"><bdi class="num">{p.num}</bdi> · {p.name[locale]}</span>
						</a>
						<div class="work-body">
							<div class="mono case-num"><bdi class="num">{p.num}</bdi> — {p.tag[locale]}</div>
							<h3 class="display">{p.name[locale]}</h3>
							<p class="case-sum">{@html nums(p.sum[locale])}</p>
							<ul class="work-points">
								{#each p.points[locale] as point}<li>{point}</li>{/each}
							</ul>
							<div class="case-metrics">
								{#each p.metrics[locale] as m}<div><b class:num={isNum(m[0])}>{m[0]}</b><span>{m[1]}</span></div>{/each}
							</div>
							<div class="work-actions">
								<a class="btn btn-solid work-live" href={p.live} target="_blank" rel="noreferrer">{t.live}</a>
								<button class="btn btn-ghost" onclick={(e) => (e.currentTarget.closest('.work-card')?.querySelector('dialog') as HTMLDialogElement).showModal()}>{t.details}</button>
								<a class="work-code" href={p.repo} target="_blank" rel="noreferrer">{t.code} <span class="ext-arrow" aria-hidden="true">↗</span></a>
							</div>
							<dialog class="arch-dialog" aria-label="{p.name[locale]} — {t.details}">
								<button class="arch-close" onclick={(e) => (e.currentTarget.closest('dialog') as HTMLDialogElement).close()} aria-label={t.close}>✕</button>
								<h3 class="display">{p.name[locale]}</h3>
								<h4>{t.challenge}</h4><p>{@html nums(p.problem[locale])}</p>
								<h4>{t.system}</h4><p>{@html nums(p.built[locale])}</p>
								<h4>{t.results}</h4><p>{@html nums(p.result[locale])}</p>
								<p class="dialog-actions"><a class="btn btn-solid" href={p.live} target="_blank" rel="noreferrer">{t.live}</a></p>
							</dialog>
						</div>
					</article>
				{/each}
			</div>

			<div class="more-block" data-reveal>
				<div class="mono eyebrow">{@html nums(t.moreEyebrow)}</div>
				<h2 class="display more-h">{t.moreH}</h2>
				<div class="more-grid">
					{#each more as m}
						<a class="more-card" href={m.href} target="_blank" rel="noreferrer">
							<h3>{m.name[locale]} <span class="ext-arrow" aria-hidden="true">↗</span></h3>
							<p>{@html nums(m.sum[locale])}</p>
						</a>
					{/each}
				</div>
			</div>
		</div>
	</section>

	<section id="capabilities" style="background:var(--bg2)">
		<div class="wrap">
			<div class="sec-head" data-reveal>
				<div>
					<div class="mono eyebrow">{@html nums(t.capEyebrow)}</div>
					<h2 class="display">{t.capH1}<br />{t.capH2}</h2>
				</div>
				<p>{t.capP}</p>
			</div>
			<div class="cap-grid">
				{#each caps as d, i}
					<div class="cap" data-reveal>
						<div class="mono eyebrow"><bdi class="num">0{i + 1}</bdi></div>
						<h3>{d.title[locale]}</h3>
						<p class="tag">{d.tag[locale]}</p>
						<ul>{#each d.items[locale] as item}<li>{item}</li>{/each}</ul>
					</div>
				{/each}
			</div>
			<div class="principles" data-reveal>
				{#each principles as p, i}
					<div class="principle"><span class="mono eyebrow"><bdi class="num">0{i + 1}</bdi></span><h4>{p.title[locale]}</h4><p>{p.sum[locale]}</p></div>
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
				<div class="mono eyebrow">{@html nums(t.aboutEyebrow)}</div>
				<h2 class="display">{t.aboutH1}<br />{t.aboutH2}</h2>
				<p>{t.aboutP1}</p>
				<p>{@html nums(t.aboutP2)}</p>
				<div class="about-facts">
					{#each t.facts as f}<div><b>{f[0]}</b><span>{f[1]}</span></div>{/each}
				</div>
			</div>
		</div>
	</section>

	<section id="contact" class="contact">
		<div class="wrap" data-reveal>
			<div class="mono eyebrow">{@html nums(t.contactEyebrow)}</div>
			<h2 class="display">{t.contactH1}<br /><em>{t.contactH2}</em></h2>
			<p>{t.contactP}</p>
			<div class="contact-actions">
				<a class="btn btn-solid magnetic" href="mailto:{PROFILE.email}?subject={encodeURIComponent(t.subject)}">{t.emailMe}</a>
				<button class="btn btn-ghost magnetic" onclick={copyEmail}>{copied ? t.copied : t.copy}</button>
				<a class="btn btn-ghost magnetic" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub <span class="ext-arrow" aria-hidden="true">↗</span></a>
				<a class="btn btn-ghost magnetic" href={PROFILE.x} target="_blank" rel="noreferrer">X / Twitter <span class="ext-arrow" aria-hidden="true">↗</span></a>
			</div>
			<p class="mono" dir="ltr" style="color:var(--faint)">{PROFILE.email}</p>
		</div>
	</section>
</main>

<footer>
	<div class="wrap foot-in">
		<span>{@html nums(t.footer)}</span>
		<span><a href="#top">{t.top}</a> · <a href={PROFILE.github} target="_blank" rel="noreferrer" dir="ltr">github.com/zeyadsleem</a></span>
	</div>
</footer>
