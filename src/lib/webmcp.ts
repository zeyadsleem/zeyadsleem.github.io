import { PROFILE } from "#lib/i18n/content.ts";

/**
 * WebMCP tools for Zeyad Sleem's portfolio.
 *
 * Exposes safe, read-mostly tools so an AI agent visiting the page can list
 * the featured projects, read one project's details, jump to a section, open
 * a project's live site or source code, get contact info, and switch the
 * page language/theme through the same controls a human visitor uses.
 * Nothing here sends messages, submits forms, or touches private data.
 *
 * Registration uses the current `document.modelContext.registerTool(tool,
 * { signal })` surface, falling back to the older `navigator.modelContext`
 * exposed by early builds. Types come from the official `webmcp-types`
 * package (referenced in app.d.ts); there is no runtime import, so browsers
 * without WebMCP simply skip registration.
 */

// Language/theme toggles animate via a view transition, so the attribute
// lands a frame or two after the click; wait briefly before reporting it.
async function waitFor(check: () => boolean): Promise<void> {
  for (let i = 0; i < 40 && !check(); i++) {
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
}

export interface PortfolioProject {
  id: string;
  name: { en: string; ar: string };
  tagline: { en: string; ar: string };
  liveUrl: string;
  repoUrl: string;
  aliases: string[];
}

/** Featured projects, mirroring the cards rendered on the home page. */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "mawid",
    name: { en: "Mawid", ar: "موعد" },
    tagline: {
      en: "Booking + client management for clinics & salons",
      ar: "حجز وإدارة عملاء للعيادات والصالونات",
    },
    liveUrl: "https://mawid.zeyadsleem1.workers.dev",
    repoUrl: "https://github.com/zeyadsleem/mawid-ai",
    aliases: ["mawid", "موعد", "mawid-ai"],
  },
  {
    id: "wasl",
    name: { en: "Wasl", ar: "وصل" },
    tagline: {
      en: "Shipments, couriers & money — one operations system",
      ar: "شحنات ومندوبين وفلوس — نظام تشغيل واحد",
    },
    liveUrl: "https://delivery.zeyadsleem1.workers.dev/login",
    repoUrl: "https://github.com/zeyadsleem/delevery-platform",
    aliases: ["wasl", "وصل", "delivery", "delevery-platform", "delivery platform"],
  },
  {
    id: "noor",
    name: { en: "Noor", ar: "نور" },
    tagline: {
      en: "Quran teaching platform with self-booking",
      ar: "منصة تعليم قرآن بحجز ذاتي",
    },
    liveUrl: "https://noor.zeyadsleem1.workers.dev",
    repoUrl: "https://github.com/zeyadsleem/noor-quran",
    aliases: ["noor", "نور", "noor-quran"],
  },
  {
    id: "beeking",
    name: { en: "Beeking Etman", ar: "مملكة النحل عتمان الأصلي" },
    tagline: {
      en: "A running honey store, Arabic-first",
      ar: "متجر عسل شغال، عربي أولًا",
    },
    liveUrl: "https://beeking-etman-website.pages.dev/",
    repoUrl: "https://github.com/zeyadsleem/beeking-etman-website",
    aliases: ["beeking", "beeking-etman", "مملكة النحل", "honey", "عسل"],
  },
];

export const SECTIONS = ["top", "work", "capabilities", "about", "contact"] as const;
export type SectionId = (typeof SECTIONS)[number];

export function findProject(query: string): PortfolioProject | undefined {
  const q = query.trim().toLowerCase();
  if (!q) return undefined;
  return PORTFOLIO_PROJECTS.find(
    (p) =>
      p.id === q ||
      p.name.en.toLowerCase() === q ||
      p.name.ar === query.trim() ||
      p.aliases.some((a) => a.toLowerCase() === q),
  );
}

function projectSummary(p: PortfolioProject) {
  return {
    id: p.id,
    name: p.name,
    tagline: p.tagline,
    liveUrl: p.liveUrl,
    repoUrl: p.repoUrl,
  };
}

const projectNameSchema = {
  type: "object",
  properties: {
    name: {
      type: "string",
      description:
        "Project id or name, English or Arabic: mawid/موعد, wasl/وصل, noor/نور, beeking/مملكة النحل.",
    },
  },
  required: ["name"],
} as const;

function unknownProject(name: string) {
  return {
    error: `Unknown project: ${name}`,
    available: PORTFOLIO_PROJECTS.map((p) => p.id),
  };
}

export function buildPortfolioTools(): WebMCP.ModelContextTool[] {
  return [
    {
      name: "list_projects",
      title: "List featured projects",
      description:
        "List Zeyad Sleem's featured live projects with their live-site and source-code URLs.",
      inputSchema: { type: "object", properties: {} },
      annotations: { readOnlyHint: true },
      execute: () => ({ projects: PORTFOLIO_PROJECTS.map(projectSummary) }),
    },
    {
      name: "get_project",
      title: "Get project details",
      description:
        "Get one featured project's name, tagline, live URL and source-code URL by id or name (English or Arabic).",
      inputSchema: projectNameSchema,
      annotations: { readOnlyHint: true },
      execute: (input) => {
        const name = String((input as { name?: unknown }).name ?? "");
        const project = findProject(name);
        return project ? projectSummary(project) : unknownProject(name);
      },
    },
    {
      name: "navigate_to_section",
      title: "Go to a page section",
      description:
        "Scroll the portfolio page to a section: top, work, capabilities, about, or contact.",
      inputSchema: {
        type: "object",
        properties: {
          section: { type: "string", enum: [...SECTIONS], description: "Section to scroll to." },
        },
        required: ["section"],
      },
      annotations: { readOnlyHint: false },
      execute: (input) => {
        const section = String((input as { section?: unknown }).section ?? "");
        if (!(SECTIONS as readonly string[]).includes(section)) {
          return { error: `Unknown section: ${section}`, available: [...SECTIONS] };
        }
        // Same animated page transition a human gets from the nav links.
        const link = document.querySelector<HTMLAnchorElement>(`a[href="#${section}"]`);
        if (link) link.click();
        else document.getElementById(section)?.scrollIntoView({ block: "start" });
        return { navigatedTo: section };
      },
    },
    {
      name: "open_project_live",
      title: "Open a project's live site",
      description: "Open a featured project's live website in a new browser tab.",
      inputSchema: projectNameSchema,
      annotations: { readOnlyHint: false },
      execute: (input) => {
        const name = String((input as { name?: unknown }).name ?? "");
        const project = findProject(name);
        if (!project) return unknownProject(name);
        const opened = window.open(project.liveUrl, "_blank", "noopener,noreferrer") !== null;
        return { project: project.id, url: project.liveUrl, opened };
      },
    },
    {
      name: "open_project_code",
      title: "Open a project's source code",
      description: "Open a featured project's GitHub repository in a new browser tab.",
      inputSchema: projectNameSchema,
      annotations: { readOnlyHint: false },
      execute: (input) => {
        const name = String((input as { name?: unknown }).name ?? "");
        const project = findProject(name);
        if (!project) return unknownProject(name);
        const opened = window.open(project.repoUrl, "_blank", "noopener,noreferrer") !== null;
        return { project: project.id, url: project.repoUrl, opened };
      },
    },
    {
      name: "contact_info",
      title: "Get contact info",
      description:
        "Get Zeyad Sleem's public contact details: email, GitHub, X/Twitter and portfolio URL.",
      inputSchema: { type: "object", properties: {} },
      annotations: { readOnlyHint: true },
      execute: () => ({
        name: PROFILE.name,
        arabicName: PROFILE.arabicName,
        title: "Software Engineer — I build complete web platforms, from idea to launch",
        email: PROFILE.email,
        github: PROFILE.github,
        x: PROFILE.x,
        portfolio: "https://zeyadsleem.pages.dev/",
      }),
    },
    {
      name: "set_language",
      title: "Set page language",
      description:
        "Switch the portfolio between Arabic (RTL) and English (LTR), using the page's own language toggle.",
      inputSchema: {
        type: "object",
        properties: {
          language: {
            type: "string",
            enum: ["ar", "en"],
            description: "ar for Arabic, en for English.",
          },
        },
        required: ["language"],
      },
      annotations: { readOnlyHint: false },
      execute: async (input) => {
        const language = String((input as { language?: unknown }).language ?? "");
        if (language !== "ar" && language !== "en") {
          return { error: `Unknown language: ${language}`, available: ["ar", "en"] };
        }
        if (document.documentElement.lang !== language) {
          const label = language === "ar" ? "عربي" : "EN";
          const button = [
            ...document.querySelectorAll<HTMLButtonElement>(".lang-pill button"),
          ].find((b) => b.textContent?.trim() === label);
          button?.click();
          await waitFor(() => document.documentElement.lang === language);
        }
        return { language: document.documentElement.lang, dir: document.documentElement.dir };
      },
    },
    {
      name: "set_theme",
      title: "Set color theme",
      description:
        "Switch the portfolio between its light and dark themes, using the page's own theme toggle.",
      inputSchema: {
        type: "object",
        properties: {
          theme: { type: "string", enum: ["light", "dark"], description: "light or dark." },
        },
        required: ["theme"],
      },
      annotations: { readOnlyHint: false },
      execute: async (input) => {
        const theme = String((input as { theme?: unknown }).theme ?? "");
        if (theme !== "light" && theme !== "dark") {
          return { error: `Unknown theme: ${theme}`, available: ["light", "dark"] };
        }
        if (document.documentElement.getAttribute("data-theme") !== theme) {
          document.querySelector<HTMLButtonElement>(".theme-btn")?.click();
          await waitFor(() => document.documentElement.getAttribute("data-theme") === theme);
        }
        return { theme: document.documentElement.getAttribute("data-theme") };
      },
    },
  ];
}

type ModelContextLike = Pick<WebMCP.ModelContext, "registerTool">;

function getModelContext(): ModelContextLike | undefined {
  if (typeof document !== "undefined" && document.modelContext) return document.modelContext;
  if (typeof navigator !== "undefined") {
    // Early WebMCP builds exposed the API on navigator instead of document.
    return (navigator as Navigator & { modelContext?: ModelContextLike }).modelContext;
  }
  return undefined;
}

/**
 * Register all portfolio tools with the browser's model context.
 * Returns a cleanup function that unregisters them (aborts the signal).
 * No-ops in browsers without WebMCP.
 */
export function registerPortfolioTools(): () => void {
  const modelContext = getModelContext();
  if (!modelContext) return () => {};
  const controller = new AbortController();
  for (const tool of buildPortfolioTools()) {
    try {
      void Promise.resolve(modelContext.registerTool(tool, { signal: controller.signal })).catch(
        () => {},
      );
    } catch {
      // A rejected registration must never break the page for human visitors.
    }
  }
  return () => controller.abort();
}
