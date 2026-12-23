// Single source for SEO/meta: rendered by svelte-meta-tags (MetaTags +
// JsonLd) in src/routes/+page.svelte, asserted by seo.test.ts. Static
// app.html keeps only charset/viewport/theme-color/manifest + the
// pre-paint locale/theme script; everything indexable lives here so the
// AR/EN variants can never drift apart.
import type { MetaTagsProps } from "svelte-meta-tags";
import { PROFILE, type Locale } from "#lib/i18n/content.ts";

export const SITE_URL = "https://zeyadsleem.pages.dev/";
export const OG_IMAGE = `${SITE_URL}og-image.png`;

const COPY = {
  en: {
    title: "Zeyad Sleem — Software Engineer & Forward Deployed Engineer (FDE)",
    description:
      "Software engineer (Forward Deployed Engineer — FDE) building complete web platforms from idea to launch: booking and payments, online stores, operations systems and dashboards, in Arabic and English.",
    ogLocale: "en_US",
    ogLocaleAlternate: "ar_EG",
    imageAlt: "Zeyad Sleem — Software Engineer and Forward Deployed Engineer (FDE)",
  },
  ar: {
    title: "زياد سليم — مهندس برمجيات (Forward Deployed Engineer — FDE)",
    description:
      "مهندس برمجيات (FDE) أبني منصات ويب متكاملة من الفكرة للإطلاق: حجز ومدفوعات، متاجر إلكترونية، أنظمة تشغيل ولوحات تحكم، بالعربي والإنجليزي.",
    ogLocale: "ar_EG",
    ogLocaleAlternate: "en_US",
    imageAlt: "زياد سليم — مهندس برمجيات (Forward Deployed Engineer — FDE)",
  },
} as const;

export function seoTitle(locale: Locale): string {
  return COPY[locale].title;
}

export function seoMeta(locale: Locale): MetaTagsProps {
  const c = COPY[locale];
  return {
    title: c.title,
    description: c.description,
    canonical: SITE_URL,
    robots: "index, follow",
    additionalRobotsProps: {
      maxSnippet: -1,
      maxImagePreview: "large",
      maxVideoPreview: -1,
    },
    languageAlternates: [
      { hrefLang: "en", href: `${SITE_URL}?lang=en` },
      { hrefLang: "ar", href: `${SITE_URL}?lang=ar` },
      { hrefLang: "x-default", href: SITE_URL },
    ],
    openGraph: {
      type: "profile",
      url: SITE_URL,
      title: c.title,
      description: c.description,
      siteName: "Zeyad Sleem",
      locale: c.ogLocale,
      profile: { firstName: "Zeyad", lastName: "Sleem", username: "zeyadsleem" },
      images: [
        {
          url: OG_IMAGE,
          secureUrl: OG_IMAGE,
          type: "image/png",
          width: 1200,
          height: 630,
          alt: c.imageAlt,
        },
      ],
    },
    twitter: {
      cardType: "summary_large_image",
      site: "@zeyadsleem",
      creator: "@zeyadsleem",
      title: c.title,
      description: c.description,
      image: OG_IMAGE,
      imageAlt: c.imageAlt,
    },
    additionalMetaTags: [
      { name: "author", content: "Zeyad Sleem" },
      { property: "og:locale:alternate", content: c.ogLocaleAlternate },
    ],
    additionalLinkTags: [
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  };
}

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}#person`,
      name: "Zeyad Sleem",
      alternateName: "زياد سليم",
      url: SITE_URL,
      image: OG_IMAGE,
      jobTitle: "Software Engineer & Forward Deployed Engineer (FDE)",
      email: `mailto:${PROFILE.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
      sameAs: [PROFILE.github, PROFILE.x, PROFILE.nafezly, PROFILE.mostaql],
      knowsLanguage: ["ar", "en"],
      knowsAbout: [
        "Web platforms",
        "Booking and payments",
        "Online stores",
        "Operations systems",
        "Dashboards",
        "Arabic and English products",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: "Zeyad Sleem",
      inLanguage: ["en", "ar"],
      publisher: { "@id": `${SITE_URL}#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}#profile`,
      url: SITE_URL,
      name: COPY.en.title,
      description: COPY.en.description,
      inLanguage: ["en", "ar"],
      isPartOf: { "@id": `${SITE_URL}#website` },
      mainEntity: { "@id": `${SITE_URL}#person` },
      primaryImageOfPage: OG_IMAGE,
    },
  ],
};
