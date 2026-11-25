export type Locale = 'en' | 'ar';

export type ProjectCategory = 'all' | 'systems' | 'fullstack' | 'arabic-cs' | 'frontend';

export interface CaseStudy {
	id: string;
	number: string;
	title: string;
	subtitle: string;
	role: string;
	period: string;
	category: Exclude<ProjectCategory, 'all'>;
	summary: string;
	metrics: { label: string; value: string }[];
	stack: string[];
	repoUrl?: string;
	liveUrl?: string;
	architecture: {
		problem: string;
		solution: string;
		pipeline: string[];
		decisions: string[];
	};
}

export interface DirectoryProject {
	name: string;
	title: string;
	description: string;
	category: Exclude<ProjectCategory, 'all'>;
	language: string;
	highlights: string[];
	repoUrl: string;
	liveUrl?: string;
}

export interface CapabilityDomain {
	id: string;
	title: string;
	tagline: string;
	items: string[];
}

export interface EngineeringPrinciple {
	index: string;
	title: string;
	description: string;
}

export interface CollaborationOption {
	id: string;
	title: string;
	description: string;
	deliverables: string;
}

export interface SiteCopy {
	meta: {
		title: string;
		description: string;
	};
	nav: {
		work: string;
		index: string;
		capabilities: string;
		contact: string;
		cmdHint: string;
		switchLang: string;
		toggleTheme: string;
		openMenu: string;
		closeMenu: string;
	};
	hero: {
		availability: string;
		location: string;
		eyebrow: string;
		headlineStart: string;
		headlineAccent: string;
		headlineEnd: string;
		subheadline: string;
		primaryCta: string;
		secondaryCta: string;
		stats: { value: string; label: string }[];
		terminalTitle: string;
		terminalTabs: {
			id: 'profile' | 'go' | 'edge';
			label: string;
			lines: { key: string; value: string; highlight?: boolean }[];
		}[];
	};
	featured: {
		eyebrow: string;
		heading: string;
		subheading: string;
		inspectArch: string;
		liveSite: string;
		sourceCode: string;
		modalProblem: string;
		modalSolution: string;
		modalPipeline: string;
		modalDecisions: string;
		closeModal: string;
		cases: CaseStudy[];
	};
	directory: {
		eyebrow: string;
		heading: string;
		subheading: string;
		filters: { id: ProjectCategory; label: string }[];
		liveLabel: string;
		repoLabel: string;
		projects: DirectoryProject[];
	};
	capabilities: {
		eyebrow: string;
		heading: string;
		subheading: string;
		domains: CapabilityDomain[];
		principlesHeading: string;
		principles: EngineeringPrinciple[];
	};
	contact: {
		eyebrow: string;
		heading: string;
		subheading: string;
		emailLabel: string;
		copyEmail: string;
		copiedEmail: string;
		directMail: string;
		scopeHeading: string;
		scopePrompt: string;
		sendBrief: string;
		options: CollaborationOption[];
		socials: { label: string; handle: string; url: string }[];
	};
	palette: {
		placeholder: string;
		empty: string;
		sectionsGroup: string;
		actionsGroup: string;
		casesGroup: string;
		closeHint: string;
	};
	footer: {
		builtWith: string;
		rights: string;
		backToTop: string;
	};
}

export const PROFILE = {
	name: 'Zeyad Sleem',
	arabicName: 'زياد سليم',
	handle: '@zeyadsleem',
	email: 'zeyadsleem1@gmail.com',
	github: 'https://github.com/zeyadsleem',
	x: 'https://x.com/zeyadsleem',
	locationTz: 'Africa/Cairo'
} as const;

export const CONTENT: Record<Locale, SiteCopy> = {
	en: {
		meta: {
			title: 'Zeyad Sleem — Systems & Full-Stack Engineer',
			description:
				'Systems & Full-Stack Engineer building resilient Go backends, edge-first TypeScript web applications, and open Arabic CS infrastructure.'
		},
		nav: {
			work: 'Case Studies',
			index: 'Open Source',
			capabilities: 'Stack & Craft',
			contact: 'Work With Me',
			cmdHint: 'Command',
			switchLang: 'عربي',
			toggleTheme: 'Toggle color theme',
			openMenu: 'Open navigation menu',
			closeMenu: 'Close navigation menu'
		},
		hero: {
			availability: 'Available for select projects & roles',
			location: 'Cairo, EG',
			eyebrow: 'Systems · Full-Stack · Edge & RTL Craft',
			headlineStart: 'Engineering',
			headlineAccent: 'resilient backends',
			headlineEnd: 'and interfaces that feel effortless.',
			subheadline:
				'I’m Zeyad Sleem — a software engineer building multi-tenant Go systems, type-safe TypeScript & SvelteKit products on Cloudflare’s edge, and the Arabic Computer Science Library.',
			primaryCta: 'Start a conversation',
			secondaryCta: 'Explore case studies',
			stats: [
				{ value: '75+', label: 'Public GitHub repos' },
				{ value: '1,038', label: 'Contributions / past year' },
				{ value: '18+', label: 'CS books translated to AR' },
				{ value: 'Go · TS', label: 'Core production languages' }
			],
			terminalTitle: 'zeyadsleem — system.spec',
			terminalTabs: [
				{
					id: 'profile',
					label: 'whoami',
					lines: [
						{ key: 'engineer', value: 'Zeyad Sleem (@zeyadsleem)', highlight: true },
						{ key: 'focus', value: 'Go Systems · Full-Stack TypeScript · Edge DBs' },
						{ key: 'frontend', value: 'SvelteKit 2 (Svelte 5) · Next.js · Tailwind v4' },
						{ key: 'backend', value: 'Go 1.27 (Gin, pgx) · Hono · oRPC · Drizzle ORM' },
						{ key: 'infra', value: 'Cloudflare Workers/D1 · PostgreSQL · Nix Flakes' },
						{ key: 'specialty', value: 'Privacy-first APIs & native EN/AR RTL craft' }
					]
				},
				{
					id: 'go',
					label: 'gateway.go',
					lines: [
						{ key: 'service', value: 'whatsapp-gateway (multi-tenant)', highlight: true },
						{ key: 'providers', value: 'whatsmeow (QR) + Meta Cloud API behind 1 contract' },
						{ key: 'security', value: 'HMAC-SHA256 webhooks · SSRF guard · AES at rest' },
						{ key: 'storage', value: 'PostgreSQL pgx/v5 · zero message-body retention' },
						{ key: 'telemetry', value: 'Prometheus metrics · zerolog · per-key rate limits' }
					]
				},
				{
					id: 'edge',
					label: 'edge.ts',
					lines: [
						{ key: 'runtime', value: 'Cloudflare Pages / Workers + D1 SQLite', highlight: true },
						{ key: 'contracts', value: 'oRPC end-to-end type-safe APIs + Zod schemas' },
						{ key: 'auth', value: 'Better Auth + signed-cookie guest flows' },
						{ key: 'testing', value: 'Vitest unit + Playwright E2E + svelte-check' },
						{ key: 'dx', value: 'Vite+ · pnpm workspaces · deterministic Nix envs' }
					]
				}
			]
		},
		featured: {
			eyebrow: '01 / Selected Engineering Work',
			heading: 'Architecture built for production, not demos.',
			subheading:
				'Deep dives into systems I designed and shipped — focusing on security boundaries, type-safe contracts, latency, and clean user experiences.',
			inspectArch: 'Inspect architecture',
			liveSite: 'Live site',
			sourceCode: 'Source code',
			modalProblem: 'The Engineering Challenge',
			modalSolution: 'System Architecture',
			modalPipeline: 'Request & Data Flow',
			modalDecisions: 'Key Decisions & Trade-offs',
			closeModal: 'Close architecture view',
			cases: [
				{
					id: 'whatsapp-gateway',
					number: '01',
					title: 'Multi-Tenant WhatsApp Gateway',
					subtitle: 'Privacy-First Messaging Infrastructure in Go',
					role: 'Systems & Backend Architect',
					period: '2026',
					category: 'systems',
					summary:
						'A lightweight multi-tenant WhatsApp gateway built in Go for retail shops and POS systems — supporting 50–100+ concurrent shop sessions via either QR Linked Device (whatsmeow) or the official Meta WhatsApp Cloud API behind a single unified interface.',
					metrics: [
						{ label: 'Concurrency', value: '50–100+ tenants' },
						{ label: 'Message Retention', value: '0 bytes stored' },
						{ label: 'Language', value: 'Go 1.27' }
					],
					stack: [
						'Go 1.27',
						'Gin',
						'whatsmeow',
						'Meta Cloud API',
						'PostgreSQL (pgx/v5)',
						'Prometheus',
						'HMAC-SHA256',
						'Arabic RTL UI'
					],
					repoUrl: 'https://github.com/zeyadsleem/whatsapp-gateway',
					architecture: {
						problem:
							'Shops need POS, booking, and notification WhatsApp integration without heavy third-party wrappers, opaque license servers, or storing customer conversations on disk.',
						solution:
							'Engineered a single-binary Go service abstracting whatsmeow and Meta Cloud API behind one provider contract, paired with an Arabic RTL admin dashboard and SwaggerUI docs.',
						pipeline: [
							'Shop POS / Backend → REST API (Per-shop SHA-256 hashed API key + x/time rate limiter)',
							'Provider Router → whatsmeow persistent session OR Meta Graph API (AES-encrypted creds)',
							'Outbound Media Guard → SSRF-protected URL fetcher / multipart validator',
							'Inbound Event → HMAC-SHA256 signed webhook dispatch with exponential backoff + jitter',
							'Observability → Prometheus /metrics + structured zerolog + graceful shutdown'
						],
						decisions: [
							'Privacy-by-design: message bodies, chat histories, and contact books are streamed and never persisted to PostgreSQL.',
							'Dual-provider abstraction lets a shop start with QR pairing and migrate seamlessly to the official Meta Cloud API with zero POS code changes.',
							'Per-shop API keys are hashed with SHA-256 at rest and displayed once; Meta app secrets are encrypted at rest.',
							'Automatic session recovery on container restart with exponential backoff and jitter avoids reconnect thundering herds.'
						]
					}
				},
				{
					id: 'arabic-cs-library',
					number: '02',
					title: 'Arabic CS Library',
					subtitle: 'Open Computer Science Infrastructure for Arabic Readers',
					role: 'Creator, Systems Translator & Platform Engineer',
					period: '2026',
					category: 'arabic-cs',
					summary:
						'An open-source Arabic computer science library built with SvelteKit and native RTL typography — hosting complete Arabic editions of 18+ foundational books and university courses from Crafting Interpreters and Database Design to MIT 6.100L and Hello Algo.',
					metrics: [
						{ label: 'Translated Books', value: '18+ complete' },
						{ label: 'Catalog Tracked', value: '56 CS sources' },
						{ label: 'Runtime Deps', value: 'Static / Offline-first' }
					],
					stack: [
						'SvelteKit',
						'Astro',
						'TypeScript',
						'Native RTL / BiDi',
						'GitHub Pages',
						'Go & TS Examples'
					],
					repoUrl: 'https://github.com/zeyadsleem/arabic-cs-library',
					liveUrl: 'https://zeyadsleem.github.io/arabic-cs-library/',
					architecture: {
						problem:
							'Arabic-speaking engineers lack cohesive, technically accurate translations of canonical CS texts that preserve code blocks, diagrams, math notation, and clean RTL reading ergonomics.',
						solution:
							'Built a static SvelteKit publishing pipeline with strict BiDi isolation for inline code/math, localized diagrams (245+ figures in Computer Networks alone), and companion standalone sites.',
						pipeline: [
							'Structured Markdown + Code AST → BiDi-safe LTR code islands inside RTL prose',
							'Local Static Asset Pipeline → Self-contained figures, transcripts & exercises',
							'SvelteKit Static Adapter → Zero-server bundle deployed to GitHub Pages',
							'Companion Sites → Full Stack Open (68 ch), Go 101 (136 articles), Go by Example (84)'
						],
						decisions: [
							'Static generation with localized assets keeps every chapter fast even on constrained connections.',
							'Strict LTR isolation on identifiers, CLI flags, and syntax-highlighted Go/TypeScript/Python snippets prevents Arabic punctuation scrambling.',
							'Consistent Arabic technical terminology glossary across compilers, networking, cryptography, and distributed systems.'
						]
					}
				},
				{
					id: 'beeking-etman-website',
					number: '03',
					title: 'Kingdom of Honey (Beeking)',
					subtitle: 'Production Arabic-First Edge E-Commerce Platform',
					role: 'Lead Full-Stack Engineer',
					period: '2026',
					category: 'fullstack',
					summary:
						'A full-featured, bilingual Arabic-first e-commerce storefront for Etman natural honey built on SvelteKit 2 (Svelte 5 runes) and Cloudflare Pages + D1 — complete with product variants, signed-cookie cart, Better Auth, oRPC contracts, and full Vitest + Playwright coverage.',
					metrics: [
						{ label: 'Edge Runtime', value: 'Cloudflare D1' },
						{ label: 'Testing', value: 'Vitest + Playwright' },
						{ label: 'i18n / Dir', value: 'Full AR/EN RTL' }
					],
					stack: [
						'SvelteKit 2 / Svelte 5',
						'TypeScript Strict',
						'Tailwind CSS v4',
						'Drizzle ORM',
						'Cloudflare D1 / libsql',
						'Better Auth',
						'oRPC + Zod',
						'GSAP + Three.js'
					],
					repoUrl: 'https://github.com/zeyadsleem/beeking-etman-website',
					liveUrl: 'https://beeking-etman-website.pages.dev/',
					architecture: {
						problem:
							'Deliver an elevated, responsive Arabic-first shopping experience at the edge with zero cold-start database pain, seamless guest-to-user checkout, and rock-solid type safety.',
						solution:
							'Designed a lazy Drizzle ORM driver that switches transparently between local libsql for fast Vitest/dev loops and Cloudflare D1 in production, backed by oRPC contracts and Better Auth.',
						pipeline: [
							'Svelte 5 Runes UI + bits-ui v2 → Accessible RTL components & GSAP/Three.js polish',
							'oRPC + Zod Validation → Type-safe server procedures & signed-cookie cart state',
							'Lazy Drizzle Driver → libsql (local tests) / Cloudflare D1 (production edge)',
							'Quality Gate → svelte-check + Vitest coverage + Playwright Chromium E2E'
						],
						decisions: [
							'Signed-cookie guest cart removes database friction before checkout while keeping cart integrity tamper-proof.',
							'Dual-target Drizzle setup lets unit and E2E suites run deterministically against local SQLite without mocking SQL behavior.',
							'Native Cairo variable font & Tailwind v4 logical utilities keep AR and EN layouts symmetrically balanced.'
						]
					}
				},
				{
					id: 'nahlah',
					number: '04',
					title: 'Nahlah Platform',
					subtitle: 'Type-Safe Edge Monorepo with Next.js, Hono & WebMCP',
					role: 'Full-Stack Architect',
					period: '2026',
					category: 'fullstack',
					summary:
						'A modern TypeScript monorepo unifying Next.js, a Hono API server, oRPC with OpenAPI generation, Drizzle ORM on Cloudflare Workers & D1, Better-Auth, PWA support, and WebMCP agent-operable interfaces.',
					metrics: [
						{ label: 'API Layer', value: 'Hono + oRPC' },
						{ label: 'Deployment', value: 'CF Workers + D1' },
						{ label: 'Agent Surface', value: 'WebMCP Native' }
					],
					stack: [
						'TypeScript',
						'Next.js',
						'Hono',
						'oRPC / OpenAPI',
						'Drizzle ORM',
						'Cloudflare Workers & D1',
						'Better-Auth',
						'WebMCP / PWA'
					],
					architecture: {
						problem:
							'Multi-package TypeScript apps often drift between frontend types, backend handlers, database schemas, and modern AI-agent tool interfaces.',
						solution:
							'Architected a Vite+ monorepo where Drizzle schemas, oRPC contracts, Hono routes, shared shadcn/ui primitives, and WebMCP UI bridges share a single source of truth.',
						pipeline: [
							'Shared UI Package (packages/ui) → Accessible shadcn/ui primitives + Tailwind CSS',
							'oRPC Contracts → End-to-end typed Next.js client + OpenAPI schema generation',
							'Hono on Cloudflare Workers → Lightweight edge request routing + Better-Auth',
							'WebMCP Bridge → Exposes structured UI capabilities for agentic workflows'
						],
						decisions: [
							'Hono + oRPC delivers sub-millisecond edge routing overhead without giving up OpenAPI documentation.',
							'Separating UI primitives into a shared workspace package enforces consistent design tokens across surfaces.',
							'Adding WebMCP early prepares the application for both human PWA users and autonomous browser agents.'
						]
					}
				}
			]
		},
		directory: {
			eyebrow: '02 / Open Source & Client Index',
			heading: 'Built in the open, tested in the real world.',
			subheading:
				'Filter across systems tools, full-stack web apps, Arabic CS translations, and handcrafted frontends.',
			filters: [
				{ id: 'all', label: 'All Work' },
				{ id: 'systems', label: 'Systems & Go' },
				{ id: 'fullstack', label: 'Full-Stack & Edge' },
				{ id: 'arabic-cs', label: 'Arabic CS' },
				{ id: 'frontend', label: 'Frontend Craft' }
			],
			liveLabel: 'Live',
			repoLabel: 'GitHub',
			projects: [
				{
					name: 'fullstack-open-ar',
					title: 'Full Stack Open — Arabic Edition',
					description:
						'Complete Arabic edition of the University of Helsinki course: 15 parts and 68 chapters covering React, Node, GraphQL, TypeScript, CI/CD, containers, and Next.js with offline-ready local assets.',
					category: 'arabic-cs',
					language: 'SvelteKit · JS',
					highlights: ['15 Parts / 68 Chapters', 'Full RTL + Search', 'Offline-capable'],
					repoUrl: 'https://github.com/zeyadsleem/fullstack-open-ar',
					liveUrl: 'https://zeyadsleem.github.io/fullstack-open-ar/'
				},
				{
					name: 'go101-ar',
					title: 'Go 101 — Arabic Edition',
					description:
						'136 deep-dive articles on Go type system, memory layout, concurrency, generics, and runtime internals rendered in a fast SvelteKit RTL static site.',
					category: 'arabic-cs',
					language: 'SvelteKit · Go',
					highlights: ['136 Technical Articles', 'Go Internals', 'RTL Code Blocks'],
					repoUrl: 'https://github.com/zeyadsleem/go101-ar',
					liveUrl: 'https://zeyadsleem.github.io/go101-ar/'
				},
				{
					name: 'gobyexample-ar',
					title: 'Go by Example — Arabic Edition',
					description:
						'84 hands-on annotated Go programs covering goroutines, channels, worker pools, HTTP servers, and testing — built with Astro for near-instant static delivery.',
					category: 'arabic-cs',
					language: 'Astro · Go',
					highlights: ['84 Annotated Examples', 'Astro Static Build', 'Bilingual Code Notes'],
					repoUrl: 'https://github.com/zeyadsleem/gobyexample-ar',
					liveUrl: 'https://zeyadsleem.github.io/gobyexample-ar/'
				},
				{
					name: 'learn-go-with-tests-ar',
					title: 'Learn Go with Tests — Arabic',
					description:
						'Test-driven Go development guide in Arabic with full RTL layout, covering fundamentals, mocking, concurrency, reflection, and HTTP servers.',
					category: 'arabic-cs',
					language: 'Go · TDD',
					highlights: ['TDD Workflow', 'Full RTL Support', 'Practical Labs'],
					repoUrl: 'https://github.com/zeyadsleem/learn-go-with-tests-ar',
					liveUrl: 'https://zeyadsleem.github.io/learn-go-with-tests-ar/'
				},
				{
					name: 'eloquent-javascript-ar',
					title: 'Eloquent JavaScript (4th Ed.) — Arabic',
					description:
						'All 22 chapters of the 4th edition translated into clear Arabic with interactive-friendly code formatting on SvelteKit.',
					category: 'arabic-cs',
					language: 'SvelteKit · JS',
					highlights: ['22 Chapters', '4th Edition', 'RTL Typography'],
					repoUrl: 'https://github.com/zeyadsleem/eloquent-javascript-ar',
					liveUrl: 'https://zeyadsleem.github.io/eloquent-javascript-ar/'
				},
				{
					name: 'gocalc',
					title: 'GoCalc Desktop',
					description:
						'Minimal, native-feeling desktop calculator engineered in Go using the Fyne GUI toolkit with clean state management and responsive layout.',
					category: 'systems',
					language: 'Go · Fyne',
					highlights: ['Native Binary', 'Fyne GUI', 'Minimal Footprint'],
					repoUrl: 'https://github.com/zeyadsleem/gocalc'
				},
				{
					name: 'codersquare',
					title: 'CoderSquare',
					description:
						'HackerNews-style social web application for developers to share, discuss, and curate engineering learning resources.',
					category: 'fullstack',
					language: 'TypeScript',
					highlights: ['Full-Stack TS', 'Community Feed', 'Clean Architecture'],
					repoUrl: 'https://github.com/zeyadsleem/codersquare'
				},
				{
					name: 'drive-clone',
					title: 'Cloud Drive Clone (T3 Stack)',
					description:
						'End-to-end type-safe cloud file manager built on the T3 stack with folder hierarchies, uploads, and responsive UI.',
					category: 'fullstack',
					language: 'TypeScript · T3',
					highlights: ['T3 Stack', 'Type-Safe API', 'Netlify Deployed'],
					repoUrl: 'https://github.com/zeyadsleem/drive-clone',
					liveUrl: 'https://zeyad-drive-clone.netlify.app'
				},
				{
					name: 'mohammed-sleem-portfolio',
					title: 'Mohammed Sleem — Designer Portfolio',
					description:
						'Bespoke client portfolio built with zero-framework static HTML/CSS, WebP art optimization, and self-hosted subsetted webfonts for instant load times.',
					category: 'frontend',
					language: 'HTML · CSS · JS',
					highlights: ['Zero Bloat', 'Subsetted Webfonts', 'Client Delivery'],
					repoUrl: 'https://github.com/zeyadsleem/mohammed-sleem-portfolio'
				}
			]
		},
		capabilities: {
			eyebrow: '03 / Capabilities & Standards',
			heading: 'The right tool, held to strict standards.',
			subheading:
				'I care as much about failure modes, schema design, and keyboard accessibility as I do about visual polish.',
			domains: [
				{
					id: 'backend',
					title: 'Systems & Backend Engineering',
					tagline: 'Concurrent services, clean boundaries, observable production behavior.',
					items: [
						'Go (Gin, pgx/v5, whatsmeow, Fyne)',
						'PostgreSQL & SQLite / Cloudflare D1',
						'HMAC Webhooks, Rate Limiting & SSRF Guards',
						'Prometheus Metrics, Structured Logging (zerolog)',
						'REST, OpenAPI & End-to-End Type-Safe oRPC'
					]
				},
				{
					id: 'fullstack',
					title: 'Full-Stack & Edge Web',
					tagline: 'Type-safe from database row to UI rune with near-zero cold starts.',
					items: [
						'TypeScript (Strict Mode) & Zod Validation',
						'SvelteKit 2 (Svelte 5 Runes) & Next.js',
						'Hono & Cloudflare Workers / Pages',
						'Drizzle ORM & Better Auth',
						'Astro Static Content Pipelines'
					]
				},
				{
					id: 'ui-rtl',
					title: 'UI Craft, Performance & RTL',
					tagline: 'Interfaces that feel deliberate in both English LTR and Arabic RTL.',
					items: [
						'Tailwind CSS v4 & CSS Logical Properties',
						'Accessible Primitives (bits-ui, shadcn/ui, ARIA)',
						'Motion & 3D (GSAP, Three.js, reduced-motion)',
						'BiDi Typography & Self-Hosted Subsetted Fonts',
						'Core Web Vitals & Offline-First Static Assets'
					]
				},
				{
					id: 'ops',
					title: 'Testing & Reproducible Ops',
					tagline: 'Confidence to ship fast without breaking production invariants.',
					items: [
						'Vitest Unit & Integration Coverage',
						'Playwright Cross-Browser E2E Testing',
						'svelte-check & Static Analysis Gates',
						'GitHub Actions CI/CD Workflows',
						'Nix Flakes & Reproducible Linux Dev Envs'
					]
				}
			],
			principlesHeading: 'How I ship software',
			principles: [
				{
					index: '01',
					title: 'Privacy & security by default',
					description:
						'Hash API keys at rest, encrypt tenant secrets, validate external URLs against SSRF, and avoid storing sensitive payloads you do not strictly need.'
				},
				{
					index: '02',
					title: 'Real testing over wishful thinking',
					description:
						'Pair strict TypeScript and Drizzle schemas with Vitest unit suites and real Playwright browser tests against local databases.'
				},
				{
					index: '03',
					title: 'Native bilingual & RTL precision',
					description:
						'RTL is not just flipping text-align. It means logical spacing, isolated LTR code/numbers, balanced Arabic typefaces, and symmetric keyboard navigation.'
				},
				{
					index: '04',
					title: 'Performance without unnecessary complexity',
					description:
						'Ship static HTML where static wins, use Go or edge workers where concurrency matters, and keep dependencies lean and auditable.'
				}
			]
		},
		contact: {
			eyebrow: '04 / Let’s Build Together',
			heading: 'Need an engineer who owns the whole stack?',
			subheading:
				'Whether you are launching a product from scratch, hardening a Go backend, or building a fast bilingual web experience — let’s talk.',
			emailLabel: 'Direct email',
			copyEmail: 'Copy email',
			copiedEmail: 'Copied to clipboard',
			directMail: 'Open email client',
			scopeHeading: 'Quick project brief',
			scopePrompt: 'Pick a focus area to prefill an intro email:',
			sendBrief: 'Send tailored email',
			options: [
				{
					id: 'fullstack',
					title: 'Full-Stack Web Product',
					description: 'SvelteKit or Next.js + Drizzle + Cloudflare D1/PostgreSQL from schema to launch.',
					deliverables: 'Architecture · UI/UX · Auth · E2E Tests'
				},
				{
					id: 'go-backend',
					title: 'Go Backend & APIs',
					description: 'High-concurrency Go microservices, webhooks, integrations, and observability.',
					deliverables: 'Go · PostgreSQL · Security · Metrics'
				},
				{
					id: 'rtl-craft',
					title: 'Arabic-First / Bilingual Web',
					description: 'High-craft EN/AR interfaces, storefronts, or publishing platforms with flawless RTL.',
					deliverables: 'BiDi RTL · Performance · SEO · Accessibility'
				},
				{
					id: 'role',
					title: 'Full-Time / Senior Role',
					description: 'Looking for a product-minded systems & full-stack engineer to join your team.',
					deliverables: 'Ownership · Code Quality · Velocity'
				}
			],
			socials: [
				{ label: 'GitHub', handle: 'github.com/zeyadsleem', url: 'https://github.com/zeyadsleem' },
				{ label: 'X / Twitter', handle: '@zeyadsleem', url: 'https://x.com/zeyadsleem' }
			]
		},
		palette: {
			placeholder: 'Jump to section, inspect a case study, or run an action...',
			empty: 'No matching commands found.',
			sectionsGroup: 'Navigation',
			casesGroup: 'Inspect Case Study Architecture',
			actionsGroup: 'Quick Actions',
			closeHint: 'ESC to close'
		},
		footer: {
			builtWith: 'Engineered with SvelteKit 2, Svelte 5, TypeScript & Tailwind CSS v4.',
			rights: 'Zeyad Sleem. Built for speed, clarity, and accessibility.',
			backToTop: 'Back to top'
		}
	},
	ar: {
		meta: {
			title: 'زياد سليم — مهندس برمجيات ونُظم Full-Stack',
			description:
				'زياد سليم — مهندس برمجيات متخصص في بناء خدمات Go عالية الاعتمادية، وتطبيقات TypeScript و SvelteKit على الحافة، ومؤسس المكتبة العربية لعلوم الحاسوب.'
		},
		nav: {
			work: 'دراسات الحالة',
			index: 'مشاريع مفتوحة',
			capabilities: 'الخبرات والمعايير',
			contact: 'تواصل معي',
			cmdHint: 'أوامر',
			switchLang: 'English',
			toggleTheme: 'تبديل المظهر',
			openMenu: 'فتح القائمة',
			closeMenu: 'إغلاق القائمة'
		},
		hero: {
			availability: 'متاح للمشاريع المميزة وفرص العمل',
			location: 'القاهرة، مصر',
			eyebrow: 'نُظم Go · تطبيقات Full-Stack · الحافة ودعم العربية',
			headlineStart: 'أبني',
			headlineAccent: 'أنظمة خلفية صلبة',
			headlineEnd: 'وواجهات سريعة تمنح المستخدم تجربة سلسة.',
			subheadline:
				'أنا زياد سليم — مهندس برمجيات أجمع بين تطوير خدمات Go متعددة المستأجرين، وبناء منتجات TypeScript و SvelteKit على Cloudflare، وقيادة مشروع المكتبة العربية لعلوم الحاسوب.',
			primaryCta: 'ابدأ محادثة',
			secondaryCta: 'استكشف دراسات الحالة',
			stats: [
				{ value: '+75', label: 'مستودعاً عاماً على GitHub' },
				{ value: '1,038', label: 'مساهمة خلال العام الأخير' },
				{ value: '+18', label: 'كتاباً تقنياً مترجماً للعربية' },
				{ value: 'Go · TS', label: 'لغات الإنتاج الأساسية' }
			],
			terminalTitle: 'zeyadsleem — مواصفات النظام',
			terminalTabs: [
				{
					id: 'profile',
					label: 'whoami',
					lines: [
						{ key: 'المهندس', value: 'زياد سليم (@zeyadsleem)', highlight: true },
						{ key: 'التخصص', value: 'أنظمة Go · Full-Stack TypeScript · قواعد Edge' },
						{ key: 'الواجهات', value: 'SvelteKit 2 (Svelte 5) · Next.js · Tailwind v4' },
						{ key: 'الخلفية', value: 'Go 1.27 (Gin, pgx) · Hono · oRPC · Drizzle ORM' },
						{ key: 'البنية', value: 'Cloudflare Workers/D1 · PostgreSQL · Nix Flakes' },
						{ key: 'الميزة', value: 'أمان وخصوصية أولاً + إتقان كامل لاتجاه RTL' }
					]
				},
				{
					id: 'go',
					label: 'gateway.go',
					lines: [
						{ key: 'الخدمة', value: 'whatsapp-gateway (متعدد المتاجر)', highlight: true },
						{ key: 'المزودون', value: 'whatsmeow (QR) + Meta Cloud API بعقد واحد' },
						{ key: 'الأمان', value: 'توقيع HMAC-SHA256 · حماية SSRF · تشفير AES' },
						{ key: 'البيانات', value: 'PostgreSQL pgx/v5 · صفر تخزين لنصوص الرسائل' },
						{ key: 'المراقبة', value: 'Prometheus metrics · zerolog · تحديد المعدل' }
					]
				},
				{
					id: 'edge',
					label: 'edge.ts',
					lines: [
						{ key: 'التشغيل', value: 'Cloudflare Pages / Workers + D1 SQLite', highlight: true },
						{ key: 'العقود', value: 'oRPC بأمان أنواع كامل + التحقق عبر Zod' },
						{ key: 'المصادقة', value: 'Better Auth + جلسات ضيوف بكوكيز موقّعة' },
						{ key: 'الاختبارات', value: 'Vitest + Playwright E2E + svelte-check' },
						{ key: 'بيئة العمل', value: 'Vite+ · pnpm · بيئات Nix قابلة لإعادة الإنتاج' }
					]
				}
			]
		},
		featured: {
			eyebrow: '01 / أعمال هندسية مختارة',
			heading: 'معمارية مصممة للإنتاج الفعلي، لا لمجرد العرض.',
			subheading:
				'نظرة عميقة على أنظمة صممتها وبنيتها بنفسي — مع التركيز على الحدود الأمنية، أمان الأنواع، الأداء، وتجربة المستخدم.',
			inspectArch: 'استعراض المعمارية',
			liveSite: 'الموقع الحي',
			sourceCode: 'الشيفرة المصدرية',
			modalProblem: 'التحدي الهندسي',
			modalSolution: 'المعمارية والحل',
			modalPipeline: 'مسار الطلبات والبيانات',
			modalDecisions: 'أبرز القرارات والمفاضلات الهندسية',
			closeModal: 'إغلاق نافذة المعمارية',
			cases: [
				{
					id: 'whatsapp-gateway',
					number: '01',
					title: 'بوابة واتساب متعددة المتاجر (WhatsApp Gateway)',
					subtitle: 'بنية مراسلة تراعي الخصوصية بلغة Go',
					role: 'مهندس النُظم والواجهة الخلفية',
					period: '2026',
					category: 'systems',
					summary:
						'بوابة واتساب خفيفة ومتعددة المستأجرين مبنية بلغة Go للمتاجر وأنظمة الكاشير (POS) — تدعم من 50 إلى 100+ جلسة متزامنة عبر الربط بالـ QR (whatsmeow) أو عبر Meta WhatsApp Cloud API الرسمي خلف واجهة برمجية موحدة.',
					metrics: [
						{ label: 'التزامن', value: '50–100+ متجر' },
						{ label: 'تخزين الرسائل', value: '0 بايت مخزّن' },
						{ label: 'اللغة', value: 'Go 1.27' }
					],
					stack: [
						'Go 1.27',
						'Gin',
						'whatsmeow',
						'Meta Cloud API',
						'PostgreSQL (pgx/v5)',
						'Prometheus',
						'HMAC-SHA256',
						'لوحة تحكم عربية RTL'
					],
					repoUrl: 'https://github.com/zeyadsleem/whatsapp-gateway',
					architecture: {
						problem:
							'تحتاج المتاجر إلى ربط أنظمة نقاط البيع والحجوزات مع واتساب دون الاعتماد على وسطاء ثقيلي الحجم أو خوادم تراخيص مغلقة، ودون تخزين محادثات العملاء.',
						solution:
							'بنيت خدمة Go موحدة تفصل منطق التطبيق عن مزود الإرسال (whatsmeow أو Meta Cloud API) مع لوحة تحكم عربية RTL وتوثيق SwaggerUI مدمج.',
						pipeline: [
							'نظام المتجر → REST API (مفتاح متجر مجزأ بـ SHA-256 + محدد معدل الطلبات)',
							'موجّه المزودين → جلسة whatsmeow الدائمة أو Meta Graph API (بيانات مشفرة بـ AES)',
							'حماية الوسائط → جلب روابط محمي ضد SSRF أو رفع متعدد الأجزاء',
							'الرسائل الواردة → إرسال Webhooks موقّعة بـ HMAC-SHA256 مع إعادة المحاولة الذكية',
							'المراقبة → مقاييس Prometheus + سجلات zerolog منظمة + إغلاق آمن للجلسات'
						],
						decisions: [
							'الخصوصية بالتصميم: لا يتم تخزين نصوص الرسائل أو سجل الدردشات أو جهات الاتصال نهائياً في قاعدة البيانات.',
							'واجهة موحدة للمزودين تتيح للمتجر البدء بالربط السريع عبر QR ثم الترقية إلى Meta API الرسمي دون تعديل سطر واحد في نظام المتجر.',
							'تجزئة مفاتيح الـ API بـ SHA-256 وتشفير أسرار Meta أثناء السكون مع حماية SSRF على روابط الصور والملفات.',
							'استعادة الجلسات تلقائياً عند إعادة تشغيل الحاوية مع تأخير أُسي وعشوائية (Jitter) لتجنب تكدس الاتصالات.'
						]
					}
				},
				{
					id: 'arabic-cs-library',
					number: '02',
					title: 'المكتبة العربية لعلوم الحاسوب',
					subtitle: 'بنية معرفية مفتوحة المصدر لعلوم الحاسوب بالعربية',
					role: 'المؤسس ومهندس المنصة والترجمة التقنية',
					period: '2026',
					category: 'arabic-cs',
					summary:
						'مكتبة عربية مفتوحة المصدر مبنية بـ SvelteKit مع دعم أصيل لاتجاه RTL — تضم ترجمات عربية كاملة لأكثر من 18 كتاباً ومساقاً جامعياً في علوم الحاسوب، من Crafting Interpreters وDatabase Design إلى MIT 6.100L وHello Algo.',
					metrics: [
						{ label: 'الكتب المترجمة', value: '+18 كتاباً كاملاً' },
						{ label: 'الفهرس المتابع', value: '56 مصدراً' },
						{ label: 'الاعتماديات', value: 'ثابت ويعمل بلا إنترنت' }
					],
					stack: [
						'SvelteKit',
						'Astro',
						'TypeScript',
						'هندسة RTL / BiDi',
						'GitHub Pages',
						'أمثلة Go و TS'
					],
					repoUrl: 'https://github.com/zeyadsleem/arabic-cs-library',
					liveUrl: 'https://zeyadsleem.github.io/arabic-cs-library/',
					architecture: {
						problem:
							'يفتقر القارئ العربي إلى ترجمات تقنية متماسكة للمصادر التأسيسية تحافظ على سلامة الكود، الرسوم التوضيحية، المعادلات، وجودة القراءة من اليمين إلى اليسار.',
						solution:
							'صممت خط بناء ثابتاً بـ SvelteKit وAstro يعزل جُزر الكود والمعادلات (LTR) بدقة داخل النص العربي، مع توطين الرسوم الهندسية (245+ شكلاً في كتاب الشبكات وحده).',
						pipeline: [
							'تحويل Markdown و AST الشيفرات → عزل BiDi آمن للأكواد داخل الفقرات العربية',
							'توطين الأصول محلياً → صور ورسوم وتفريغات مدمجة للعمل دون اتصال',
							'SvelteKit Static Adapter → حزم سريعة منشورة على GitHub Pages',
							'مواقع شقيقة متخصصة → Full Stack Open (68 فصلاً) و Go 101 (136 مقالاً)'
						],
						decisions: [
							'التوليد الثابت مع استضافة الأصول محلياً يضمن سرعة فائقة حتى على الشبكات البطيئة.',
							'عزل اتجاه LTR الصارم للمعرّفات وأوامر الطرفية يمنع تداخل علامات الترقيم العربية مع الكود.',
							'توحيد المصطلحات الهندسية عبر المترجمات والشبكات والتشفير وهندسة الواجهات.'
						]
					}
				},
				{
					id: 'beeking-etman-website',
					number: '03',
					title: 'مملكة النحل — متجر عتمان (Beeking)',
					subtitle: 'منصة تجارة إلكترونية عربية أولاً على الحافة',
					role: 'المهندس الرئيسي للواجهة والخلفية',
					period: '2026',
					category: 'fullstack',
					summary:
						'متجر إلكتروني متكامل ثنائي اللغة (عربي أولاً RTL) لعسل عتمان الطبيعي، مبني بـ SvelteKit 2 (Svelte 5 Runes) وCloudflare Pages + D1 — يشمل تنوعات المنتجات، سلة مشتريات موقّعة، مصادقة Better Auth، واختبارات Vitest + Playwright.',
					metrics: [
						{ label: 'قاعدة البيانات', value: 'Cloudflare D1' },
						{ label: 'الاختبارات', value: 'Vitest + Playwright' },
						{ label: 'التدويل', value: 'AR / EN RTL كامل' }
					],
					stack: [
						'SvelteKit 2 / Svelte 5',
						'TypeScript Strict',
						'Tailwind CSS v4',
						'Drizzle ORM',
						'Cloudflare D1 / libsql',
						'Better Auth',
						'oRPC + Zod',
						'GSAP + Three.js'
					],
					repoUrl: 'https://github.com/zeyadsleem/beeking-etman-website',
					liveUrl: 'https://beeking-etman-website.pages.dev/',
					architecture: {
						problem:
							'تقديم تجربة تسوق عربية راقية وسريعة على الحافة دون تعقيدات قواعد البيانات التقليدية، مع دعم الشراء للضيوف وتغطية اختبارية شاملة.',
						solution:
							'بناء موصّل Drizzle كسول (Lazy Driver) يعمل محلياً عبر libsql للتطوير والاختبارات، ويتحول تلقائياً إلى Cloudflare D1 في الإنتاج، مع عقود oRPC ومصادقة Better Auth.',
						pipeline: [
							'واجهات Svelte 5 + bits-ui v2 → مكونات RTL متاحة مع حركات GSAP و Three.js',
							'oRPC + Zod → إجراءات خادم بأمان أنواع كامل وسلة مشتريات في كوكيز موقّعة',
							'Drizzle Lazy Driver → libsql محلي للاختبارات / Cloudflare D1 للإنتاج',
							'بوابة الجودة → svelte-check + تغطية Vitest + اختبارات Playwright Chromium'
						],
						decisions: [
							'حفظ سلة الضيف في كوكيز موقّعة يقلل الضغط على قاعدة البيانات ويمنع التلاعب بالأسعار.',
							'تشغيل الاختبارات على libsql فعلي يضمن مطابقة سلوك SQL للإنتاج دون محاكاة وهمية.',
							'استخدام خط Cairo المتغير وخصائص Tailwind v4 المنطقية يحافظ على تناسق النسختين العربية والإنجليزية.'
						]
					}
				},
				{
					id: 'nahlah',
					number: '04',
					title: 'منصة نحلة (Nahlah)',
					subtitle: 'Monorepo حديث بأمان أنواع شامل و WebMCP',
					role: 'معماري Full-Stack',
					period: '2026',
					category: 'fullstack',
					summary:
						'مشروع Monorepo حديث بـ TypeScript يجمع بين Next.js وخادم Hono و oRPC مع توثيق OpenAPI، و Drizzle ORM على Cloudflare Workers و D1، ومصادقة Better-Auth، ودعم PWA وواجهات WebMCP القابلة للتشغيل بواسطة الوكلاء الذكيين.',
					metrics: [
						{ label: 'طبقة الـ API', value: 'Hono + oRPC' },
						{ label: 'الاستضافة', value: 'CF Workers + D1' },
						{ label: 'دعم الوكلاء', value: 'WebMCP أصيل' }
					],
					stack: [
						'TypeScript',
						'Next.js',
						'Hono',
						'oRPC / OpenAPI',
						'Drizzle ORM',
						'Cloudflare Workers & D1',
						'Better-Auth',
						'WebMCP / PWA'
					],
					architecture: {
						problem:
							'تتعرض مشاريع Monorepo غالباً لانفصال الأنواع بين الواجهة والخادم وقواعد البيانات، فضلاً عن افتقارها لواجهات منظمة للوكلاء الذكيين.',
						solution:
							'توحيد العقود في حزمة واحدة عبر Drizzle و oRPC و Hono مع حزمة واجهات مشتركة (packages/ui) وجسر WebMCP.',
						pipeline: [
							'حزمة واجهات مشتركة (packages/ui) → مكونات shadcn/ui متاحة وقابلة لإعادة الاستخدام',
							'عقود oRPC → عميل Next.js موثوق الأنواع + توليد مواصفات OpenAPI تلقائياً',
							'خادم Hono على Cloudflare Workers → توجيه فائق السرعة مع Better-Auth',
							'جسر WebMCP → إتاحة إجراءات الواجهة بشكل منظم لوكلاء المتصفح'
						],
						decisions: [
							'الجمع بين Hono و oRPC يعطي سرعة استجابة فائقة على الحافة مع توثيق OpenAPI مجاني.',
							'عزل مكونات الواجهة في حزمة مستقلة يضمن اتساق التصميم عبر جميع التطبيقات.',
							'دعم WebMCP المبكر يجهز المنصة للمستخدمين البشريين ووكلاء الذكاء الاصطناعي معاً.'
						]
					}
				}
			]
		},
		directory: {
			eyebrow: '02 / فهرس المصادر المفتوحة وأعمال العملاء',
			heading: 'مشاريع منشورة في العلن ومختبرة عملياً.',
			subheading:
				'تصفح الأعمال حسب المسار: أنظمة Go، تطبيقات الحافة، المكتبة العربية لعلوم الحاسوب، أو الواجهات المصممة بدقة.',
			filters: [
				{ id: 'all', label: 'الكل' },
				{ id: 'systems', label: 'أنظمة و Go' },
				{ id: 'fullstack', label: 'Full-Stack والحافة' },
				{ id: 'arabic-cs', label: 'علوم الحاسوب بالعربية' },
				{ id: 'frontend', label: 'هندسة الواجهات' }
			],
			liveLabel: 'معاينة',
			repoLabel: 'GitHub',
			projects: [
				{
					name: 'fullstack-open-ar',
					title: 'دورة Full Stack Open — النسخة العربية',
					description:
						'الترجمة العربية الكاملة لدورة جامعة هلسنكي: 15 جزءاً و68 فصلاً تشمل React وNode وGraphQL وTypeScript وCI/CD والحاويات وNext.js مع عمل دون اتصال.',
					category: 'arabic-cs',
					language: 'SvelteKit · JS',
					highlights: ['15 جزءاً / 68 فصلاً', 'بحث مدمج + RTL', 'يعمل بلا إنترنت'],
					repoUrl: 'https://github.com/zeyadsleem/fullstack-open-ar',
					liveUrl: 'https://zeyadsleem.github.io/fullstack-open-ar/'
				},
				{
					name: 'go101-ar',
					title: 'Go 101 — النسخة العربية',
					description:
						'136 مقالاً معمقاً في نظام أنواع لغة Go، إدارة الذاكرة، التزامن، والـ Generics في موقع SvelteKit ثابت وسريع.',
					category: 'arabic-cs',
					language: 'SvelteKit · Go',
					highlights: ['136 مقالاً تقنياً', 'تعمق في Go', 'دعم كامل للـ RTL'],
					repoUrl: 'https://github.com/zeyadsleem/go101-ar',
					liveUrl: 'https://zeyadsleem.github.io/go101-ar/'
				},
				{
					name: 'gobyexample-ar',
					title: 'Go بالأمثلة — النسخة العربية',
					description:
						'84 مثالاً برمجياً مشروحاً في لغة Go من الـ Goroutines والقنوات إلى خوادم HTTP والاختبارات، مبني بـ Astro.',
					category: 'arabic-cs',
					language: 'Astro · Go',
					highlights: ['84 مثالاً عملياً', 'بناء Astro سريع', 'شروحات ثنائية اللغة'],
					repoUrl: 'https://github.com/zeyadsleem/gobyexample-ar',
					liveUrl: 'https://zeyadsleem.github.io/gobyexample-ar/'
				},
				{
					name: 'learn-go-with-tests-ar',
					title: 'تعلّم Go مع الاختبارات — بالعربية',
					description:
						'دليل التطوير الموجه بالاختبارات (TDD) بلغة Go مترجماً للعربية مع تنسيق RTL كامل وتطبيقات عملية.',
					category: 'arabic-cs',
					language: 'Go · TDD',
					highlights: ['منهجية TDD', 'دعم RTL كامل', 'تمارين تطبيقية'],
					repoUrl: 'https://github.com/zeyadsleem/learn-go-with-tests-ar',
					liveUrl: 'https://zeyadsleem.github.io/learn-go-with-tests-ar/'
				},
				{
					name: 'eloquent-javascript-ar',
					title: 'Eloquent JavaScript (الطبعة الرابعة) — بالعربية',
					description:
						'جميع فصول الكتاب الـ 22 مترجمة بدقة إلى العربية على منصة SvelteKit ثابتة ومريحة للقراءة.',
					category: 'arabic-cs',
					language: 'SvelteKit · JS',
					highlights: ['22 فصلاً كاملاً', 'الطبعة الرابعة', 'خطوط وتنسيق عربي'],
					repoUrl: 'https://github.com/zeyadsleem/eloquent-javascript-ar',
					liveUrl: 'https://zeyadsleem.github.io/eloquent-javascript-ar/'
				},
				{
					name: 'gocalc',
					title: 'حاسبة GoCalc لسطح المكتب',
					description:
						'تطبيق سطح مكتب بسيط وسريع للآلة الحاسبة مبني بلغة Go ومكتبة Fyne الرسومية.',
					category: 'systems',
					language: 'Go · Fyne',
					highlights: ['ملف تنفيذي أصيل', 'واجهة Fyne', 'أداء خفيف'],
					repoUrl: 'https://github.com/zeyadsleem/gocalc'
				},
				{
					name: 'codersquare',
					title: 'CoderSquare',
					description:
						'تطبيق ويب مجتمعي على طراز HackerNews لمشاركة وتقييم مصادر التعلّم البرمجية.',
					category: 'fullstack',
					language: 'TypeScript',
					highlights: ['Full-Stack TS', 'محتوى مجتمعي', 'هيكلة نظيفة'],
					repoUrl: 'https://github.com/zeyadsleem/codersquare'
				},
				{
					name: 'drive-clone',
					title: 'محاكي Google Drive (T3 Stack)',
					description:
						'تطبيق تخزين سحابي وإدارة ملفات بأمان أنواع شامل مبني بحزمة T3 ومنشور على Netlify.',
					category: 'fullstack',
					language: 'TypeScript · T3',
					highlights: ['T3 Stack', 'أمان أنواع شامل', 'نشر Netlify'],
					repoUrl: 'https://github.com/zeyadsleem/drive-clone',
					liveUrl: 'https://zeyad-drive-clone.netlify.app'
				},
				{
					name: 'mohammed-sleem-portfolio',
					title: 'موقع أعمال المصمم محمد سليم',
					description:
						'موقع عميل مخصص مبني بـ HTML/CSS ثابت دون أطر ثقيلة، مع صور WebP وخطوط ويب مقطّعة مستضافة محلياً لسرعة تحميل فورية.',
					category: 'frontend',
					language: 'HTML · CSS · JS',
					highlights: ['صفر تعقيد زائد', 'خطوط محلية مقطّعة', 'تسليم عميل فعلي'],
					repoUrl: 'https://github.com/zeyadsleem/mohammed-sleem-portfolio'
				}
			]
		},
		capabilities: {
			eyebrow: '03 / القدرات والمعايير الهندسية',
			heading: 'الأداة المناسبة، وفق معايير هندسية صارمة.',
			subheading:
				'أهتم بحالات الفشل وتصميم قواعد البيانات وإتاحة لوحة المفاتيح بقدر اهتمامي بجمال الواجهة.',
			domains: [
				{
					id: 'backend',
					title: 'هندسة النُظم والخلفية',
					tagline: 'خدمات متزامنة، حدود واضحة، وقابلية مراقبة في الإنتاج.',
					items: [
						'Go (Gin, pgx/v5, whatsmeow, Fyne)',
						'PostgreSQL و SQLite / Cloudflare D1',
						'تواقيع HMAC، تحديد المعدل، وحماية SSRF',
						'مقاييس Prometheus وسجلات zerolog',
						'REST و OpenAPI وعقود oRPC'
					]
				},
				{
					id: 'fullstack',
					title: 'تطبيقات الويب الكاملة والحافة',
					tagline: 'أمان أنواع من صف قاعدة البيانات إلى الواجهة دون تأخير التشغيل.',
					items: [
						'TypeScript (الوضع الصارم) و Zod',
						'SvelteKit 2 (Svelte 5 Runes) و Next.js',
						'Hono و Cloudflare Workers / Pages',
						'Drizzle ORM و Better Auth',
						'خطوط بناء Astro للمحتوى الثابت'
					]
				},
				{
					id: 'ui-rtl',
					title: 'جودة الواجهات والأداء و RTL',
					tagline: 'واجهات متقنة باللغتين العربية والإنجليزية على حد سواء.',
					items: [
						'Tailwind CSS v4 وخصائص CSS المنطقية',
						'مكونات متاحة (bits-ui, shadcn/ui, ARIA)',
						'الحركة والرسوم (GSAP, Three.js, reduced-motion)',
						'خطوط عربية متوازنة وتقطيع الخطوط محلياً',
						'مؤشرات الويب الأساسية وأصول تعمل بلا إنترنت'
					]
				},
				{
					id: 'ops',
					title: 'الاختبارات وبيئات التشغيل',
					tagline: 'ثقة كاملة في النشر السريع دون كسر استقرار النظام.',
					items: [
						'اختبارات الوحدة والتكامل عبر Vitest',
						'اختبارات المتصفح الشاملة عبر Playwright',
						'فحص الأنواع عبر svelte-check',
						'أتمتة التكامل والنشر GitHub Actions',
						'بيئات Nix Flakes القابلة لإعادة الإنتاج'
					]
				}
			],
			principlesHeading: 'كيف أبني البرمجيات',
			principles: [
				{
					index: '01',
					title: 'الأمان والخصوصية بالتصميم',
					description:
						'تجزئة المفاتيح وتشفير الأسرار عند السكون، فحص الروابط ضد SSRF، وعدم تخزين أي بيانات حساسة لا يتطلبها العمل فعلياً.'
				},
				{
					index: '02',
					title: 'اختبارات حقيقية لا تخمين',
					description:
						'الجمع بين TypeScript الصارم وDrizzle مع اختبارات Vitest واختبارات Playwright الفعلية على قواعد بيانات حقيقية.'
				},
				{
					index: '03',
					title: 'إتقان العربية واتجاه RTL أصيلاً',
					description:
						'دعم العربية لا يعني عكس المحاذاة فحسب، بل ضبط الهوامش المنطقية، عزل الأكواد والأرقام، واختيار خطوط مقروءة ومتناغمة.'
				},
				{
					index: '04',
					title: 'أداء عالٍ دون تعقيد مصطنع',
					description:
						'نشر صفحات ثابتة حين يكفي الثابت، واستخدام Go أو Edge Workers حين تتطلب الخدمة التزامن والسرعة، مع تقليل الاعتماديات.'
				}
			]
		},
		contact: {
			eyebrow: '04 / لنعمل معاً',
			heading: 'تبحث عن مهندس يمسك المشروع من القاعدة إلى الواجهة؟',
			subheading:
				'سواء كنت تطلق منتجاً جديداً، تطور خدمة Go عالية الاعتمادية، أو تحتاج منصة ثنائية اللغة فائقة السرعة — يسعدني تواصلك.',
			emailLabel: 'البريد المباشر',
			copyEmail: 'نسخ البريد',
			copiedEmail: 'تم النسخ!',
			directMail: 'فتح تطبيق البريد',
			scopeHeading: 'ملخص سريع للتواصل',
			scopePrompt: 'اختر نوع التعاون لتجهيز رسالة مبدئية مباشرة:',
			sendBrief: 'إرسال رسالة مخصصة',
			options: [
				{
					id: 'fullstack',
					title: 'بناء منتج Full-Stack متكامل',
					description: 'SvelteKit أو Next.js مع Drizzle و Cloudflare D1/PostgreSQL حتى الإطلاق.',
					deliverables: 'معمارية · واجهات · مصادقة · اختبارات'
				},
				{
					id: 'go-backend',
					title: 'تطوير أنظمة وخدمات Go',
					description: 'خدمات خلفية متزامنة، Webhooks، تكاملات API، ومراقبة الإنتاج.',
					deliverables: 'Go · PostgreSQL · أمان · مقاييس'
				},
				{
					id: 'rtl-craft',
					title: 'منصات عربية أو ثنائية اللغة',
					description: 'متاجر، منصات تعليمية، أو مواقع تعريفية بإتقان RTL وأداء عالٍ.',
					deliverables: 'هندسة RTL · أداء · SEO · إتاحة'
				},
				{
					id: 'role',
					title: 'فرصة عمل بدوام كامل',
					description: 'الانضمام لفريق هندسي لبناء منتجات حقيقية بمعايير عالية.',
					deliverables: 'ملكية كاملة · جودة كود · سرعة تنفيذ'
				}
			],
			socials: [
				{ label: 'GitHub', handle: 'github.com/zeyadsleem', url: 'https://github.com/zeyadsleem' },
				{ label: 'X / تويتر', handle: '@zeyadsleem', url: 'https://x.com/zeyadsleem' }
			]
		},
		palette: {
			placeholder: 'انتقل لقسم، افتح دراسة حالة، أو نفّذ أمراً سريعاً...',
			empty: 'لا توجد أوامر مطابقة.',
			sectionsGroup: 'التنقل',
			casesGroup: 'استعراض معمارية المشاريع',
			actionsGroup: 'إجراءات سريعة',
			closeHint: 'ESC للإغلاق'
		},
		footer: {
			builtWith: 'مبني بـ SvelteKit 2 و Svelte 5 و TypeScript و Tailwind CSS v4.',
			rights: 'زياد سليم. صُمم للسرعة والوضوح وإتاحة الوصول.',
			backToTop: 'العودة للأعلى'
		}
	}
};
