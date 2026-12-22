// Featured work data (4 projects) + secondary work + capabilities.
// Copy lives here per-locale; images are device/locale matched.
import {
  BEEKING_EN_IMG,
  BEEKING_EN_MOBILE_IMG,
  BEEKING_IMG,
  BEEKING_MOBILE_IMG,
  DELIVERY_EN_IMG,
  DELIVERY_EN_MOBILE_IMG,
  DELIVERY_IMG,
  DELIVERY_MOBILE_IMG,
  MAWID_EN_IMG,
  MAWID_EN_MOBILE_IMG,
  MAWID_IMG,
  MAWID_MOBILE_IMG,
  NOOR_EN_IMG,
  NOOR_EN_MOBILE_IMG,
  NOOR_IMG,
  NOOR_MOBILE_IMG,
} from "#lib/assets/images.ts";
import {
  MAWID_HOME_DESKTOP,
  MAWID_HOME_MOBILE,
  MAWID_BOOKING_DESKTOP,
  MAWID_BOOKING_MOBILE,
  MAWID_DASHBOARD_DESKTOP,
  MAWID_DASHBOARD_MOBILE,
  MAWID_APPOINTMENTS_DESKTOP,
  MAWID_APPOINTMENTS_MOBILE,
  MAWID_CLIENTS_DESKTOP,
  MAWID_CLIENTS_MOBILE,
  WASL_LOGIN_DESKTOP,
  WASL_LOGIN_MOBILE,
  WASL_HOME_DESKTOP,
  WASL_HOME_MOBILE,
  WASL_APPS_DESKTOP,
  WASL_APPS_MOBILE,
  WASL_SHIPMENTS_DESKTOP,
  WASL_SHIPMENTS_MOBILE,
  WASL_DISPATCH_DESKTOP,
  WASL_DISPATCH_MOBILE,
  NOOR_HOME_DESKTOP,
  NOOR_HOME_MOBILE,
  NOOR_PRICING_DESKTOP,
  NOOR_PRICING_MOBILE,
  NOOR_BOOK_DESKTOP,
  NOOR_BOOK_MOBILE,
  NOOR_PLAN_DESKTOP,
  NOOR_PLAN_MOBILE,
  NOOR_DASHBOARD_DESKTOP,
  NOOR_DASHBOARD_MOBILE,
  BEEKING_HOME_DESKTOP,
  BEEKING_HOME_MOBILE,
  BEEKING_HONEY_DESKTOP,
  BEEKING_HONEY_MOBILE,
  BEEKING_VIP_DESKTOP,
  BEEKING_VIP_MOBILE,
  BEEKING_TOOLS_DESKTOP,
  BEEKING_TOOLS_MOBILE,
  BEEKING_CART_DESKTOP,
  BEEKING_CART_MOBILE,
} from "#lib/assets/galleries.ts";
import type { Locale } from "#lib/i18n/content.ts";

export type Project = {
  id: string;
  num: string;
  img: Record<Locale, string>;
  imgMobile: Record<Locale, string>;
  live: string;
  repo: string;
  name: Record<Locale, string>;
  tag: Record<Locale, string>;
  sum: Record<Locale, string>;
  problem: Record<Locale, string>;
  built: Record<Locale, string>;
  result: Record<Locale, string>;
  gallery: { caption: Record<Locale, string>; desktop: string; mobile: string }[];
};
export const PROJECTS: Project[] = [
  {
    id: "mawid",
    num: "01",
    img: { ar: MAWID_IMG, en: MAWID_EN_IMG },
    imgMobile: { ar: MAWID_MOBILE_IMG, en: MAWID_EN_MOBILE_IMG },
    live: "https://mawid.zeyadsleem1.workers.dev",
    repo: "https://github.com/zeyadsleem/mawid-ai",
    name: { en: "Mawid", ar: "موعد" },
    tag: {
      en: "Booking + client management for clinics & salons",
      ar: "حجز وإدارة عملاء للعيادات والصالونات",
    },
    sum: {
      en: "Online booking, an AI receptionist, and one dashboard for appointments and clients.",
      ar: "حجز أونلاين، موظف استقبال ذكي، ولوحة واحدة للمواعيد والعملاء.",
    },
    problem: {
      en: "Clinics and salons lose bookings to phone tag and no-shows, and most booking tools ignore Arabic.",
      ar: "العيادات والصالونات بتخسر حجوزات بسبب التليفونات وعدم الحضور، وأغلب أدوات الحجز بتتجاهل العربي.",
    },
    built: {
      en: "A public booking page with real availability, an AI receptionist that answers from the business’s own data and creates bookings, plus a full dashboard for appointments, clients, services and staff.",
      ar: "صفحة حجز عامة بمواعيد حقيقية، وموظف استقبال ذكي بيرد من بيانات الشغل نفسه وبيعمل الحجز، ولوحة كاملة للمواعيد والعملاء والخدمات والفريق.",
    },
    result: {
      en: "Live today with a public demo anyone can try. Conflicting bookings are rejected automatically.",
      ar: "شغال النهارده وله نسخة تجريبية عامة أي حد يقدر يجرّبها. الحجز المتعارض بيترفض تلقائيًا.",
    },
    gallery: [
      {
        caption: { ar: "الصفحة الرئيسية", en: "Home" },
        desktop: MAWID_HOME_DESKTOP,
        mobile: MAWID_HOME_MOBILE,
      },
      {
        caption: { ar: "صفحة الحجز", en: "Booking page" },
        desktop: MAWID_BOOKING_DESKTOP,
        mobile: MAWID_BOOKING_MOBILE,
      },
      {
        caption: { ar: "لوحة التحكم", en: "Dashboard" },
        desktop: MAWID_DASHBOARD_DESKTOP,
        mobile: MAWID_DASHBOARD_MOBILE,
      },
      {
        caption: { ar: "المواعيد", en: "Appointments" },
        desktop: MAWID_APPOINTMENTS_DESKTOP,
        mobile: MAWID_APPOINTMENTS_MOBILE,
      },
      {
        caption: { ar: "العملاء", en: "Clients" },
        desktop: MAWID_CLIENTS_DESKTOP,
        mobile: MAWID_CLIENTS_MOBILE,
      },
    ],
  },
  {
    id: "wasl",
    num: "02",
    img: { ar: DELIVERY_IMG, en: DELIVERY_EN_IMG },
    imgMobile: { ar: DELIVERY_MOBILE_IMG, en: DELIVERY_EN_MOBILE_IMG },
    live: "https://delivery.zeyadsleem1.workers.dev/login",
    repo: "https://github.com/zeyadsleem/delevery-platform",
    name: { en: "Wasl", ar: "وصل" },
    tag: {
      en: "Shipments, couriers & money — one operations system",
      ar: "شحنات ومندوبين وفلوس — نظام تشغيل واحد",
    },
    sum: {
      en: "Dispatch, courier app, settlements and an audited money ledger.",
      ar: "توزيع، تطبيق مندوب، تسويات، ودفتر فلوس موثق.",
    },
    problem: {
      en: "Delivery money is where systems break: two people posting against the same cash at once, and no record of who did what.",
      ar: "فلوس التوصيل هي نقطة كسر الأنظمة: اتنين بيخصموا من نفس العهدة في نفس اللحظة، ومفيش سجل مين عمل إيه.",
    },
    built: {
      en: "Guards inside every money write so the losing request writes nothing, an audit record saved with each movement, corrections by reversal instead of editing, and an offline courier app.",
      ar: "حماية جوه كل عملية فلوس فالطلب الخاسر ما بيكتبش حاجة، وسجل تدقيق بيتحفظ مع كل حركة، وتصحيح بالعكس بدل التعديل، وتطبيق مندوب يشتغل من غير نت.",
    },
    result: {
      en: "All gates green: 75 unit tests, 59 browser tests, and 145 responsive checks across 29 screens.",
      ar: "كل الفحوصات خضراء: 75 اختبار وحدة و59 اختبار متصفح و145 فحص ريسبونسيف على 29 شاشة.",
    },
    gallery: [
      {
        caption: { ar: "تسجيل الدخول", en: "Login" },
        desktop: WASL_LOGIN_DESKTOP,
        mobile: WASL_LOGIN_MOBILE,
      },
      {
        caption: { ar: "الرئيسية", en: "Home" },
        desktop: WASL_HOME_DESKTOP,
        mobile: WASL_HOME_MOBILE,
      },
      {
        caption: { ar: "التطبيقات", en: "Apps" },
        desktop: WASL_APPS_DESKTOP,
        mobile: WASL_APPS_MOBILE,
      },
      {
        caption: { ar: "الشحنات", en: "Shipments" },
        desktop: WASL_SHIPMENTS_DESKTOP,
        mobile: WASL_SHIPMENTS_MOBILE,
      },
      {
        caption: { ar: "التوزيع", en: "Dispatch" },
        desktop: WASL_DISPATCH_DESKTOP,
        mobile: WASL_DISPATCH_MOBILE,
      },
    ],
  },
  {
    id: "noor",
    num: "03",
    img: { ar: NOOR_IMG, en: NOOR_EN_IMG },
    imgMobile: { ar: NOOR_MOBILE_IMG, en: NOOR_EN_MOBILE_IMG },
    live: "https://noor.zeyadsleem1.workers.dev",
    repo: "https://github.com/zeyadsleem/noor-quran",
    name: { en: "Noor", ar: "نور" },
    tag: { en: "Quran teaching platform with self-booking", ar: "منصة تعليم قرآن بحجز ذاتي" },
    sum: {
      en: "Clear EGP packages, booking in the student’s timezone, daily memorization progress.",
      ar: "باقات واضحة بالجنيه، حجز بتوقيت الطالب، ومتابعة حفظ يومية.",
    },
    problem: {
      en: "Quran teaching usually sells over chat with hidden prices and manual scheduling. Students can’t see a plan or book themselves.",
      ar: "تعليم القرآن غالبًا بيتباع في الشات بأسعار مخفية وجدولة يدوية. الطالب مش شايف خطة ولا يقدر يحجز بنفسه.",
    },
    built: {
      en: "A complete platform for Sheikh Mohamed El Komy: tracks, a daily memorization plan, individual and group packages, live circles, and student/teacher dashboards.",
      ar: "منصة كاملة للشيخ محمد الكومي: مسارات، خطة حفظ يومية، باقات فردية وجماعية، حلقات مباشرة، ولوحات للطالب والمعلم.",
    },
    result: {
      en: "Live with real booking, package balances, and a progress board students actually follow.",
      ar: "شغالة بحجز حقيقي وأرصدة باقات ولوحة تقدم الطالب بيتبعها فعلًا.",
    },
    gallery: [
      {
        caption: { ar: "الصفحة الرئيسية", en: "Home" },
        desktop: NOOR_HOME_DESKTOP,
        mobile: NOOR_HOME_MOBILE,
      },
      {
        caption: { ar: "الباقات والأسعار", en: "Packages & pricing" },
        desktop: NOOR_PRICING_DESKTOP,
        mobile: NOOR_PRICING_MOBILE,
      },
      {
        caption: { ar: "الحجز", en: "Booking" },
        desktop: NOOR_BOOK_DESKTOP,
        mobile: NOOR_BOOK_MOBILE,
      },
      {
        caption: { ar: "خطة الحفظ", en: "Memorization plan" },
        desktop: NOOR_PLAN_DESKTOP,
        mobile: NOOR_PLAN_MOBILE,
      },
      {
        caption: { ar: "لوحة الطالب", en: "Student dashboard" },
        desktop: NOOR_DASHBOARD_DESKTOP,
        mobile: NOOR_DASHBOARD_MOBILE,
      },
    ],
  },
  {
    id: "beeking",
    num: "04",
    img: { ar: BEEKING_IMG, en: BEEKING_EN_IMG },
    imgMobile: { ar: BEEKING_MOBILE_IMG, en: BEEKING_EN_MOBILE_IMG },
    live: "https://beeking-etman-website.pages.dev/",
    repo: "https://github.com/zeyadsleem/beeking-etman-website",
    name: { en: "Beeking Etman", ar: "مملكة النحل عتمان الأصلي" },
    tag: { en: "A running honey store, Arabic-first", ar: "متجر عسل شغال، عربي أولًا" },
    sum: {
      en: "192 products, cart and checkout, Arabic and English — phone-first.",
      ar: "192 منتجًا وسلة ودفع، عربي وإنجليزي — للموبايل أولًا.",
    },
    problem: {
      en: "The old store buried products under a heavy 3D intro — visitors scrolled three screens before seeing a price.",
      ar: "المتجر القديم كان دافن المنتجات تحت مقدمة ثلاثية الأبعاد تقيلة — الزائر بيعدّي ثلاث شاشات قبل ما يشوف سعر.",
    },
    built: {
      en: "A clean storefront: product first, honest photos for every item, a cart that counts product types correctly, and automated tests and deployment.",
      ar: "واجهة متجر نضيفة: المنتج أولًا، صورة معبّرة لكل صنف، سلة بتعدّ الأنواع صح، واختبارات ونشر تلقائي.",
    },
    result: {
      en: "Live store, green pipeline, and a design the owner can actually sell from.",
      ar: "متجر حي وخط نشر أخضر وتصميم صاحب الشغل يقدر يبيع منه فعلًا.",
    },
    gallery: [
      {
        caption: { ar: "الصفحة الرئيسية", en: "Home" },
        desktop: BEEKING_HOME_DESKTOP,
        mobile: BEEKING_HOME_MOBILE,
      },
      {
        caption: { ar: "متجر العسل", en: "Honey store" },
        desktop: BEEKING_HONEY_DESKTOP,
        mobile: BEEKING_HONEY_MOBILE,
      },
      {
        caption: { ar: "قسم VIP", en: "VIP section" },
        desktop: BEEKING_VIP_DESKTOP,
        mobile: BEEKING_VIP_MOBILE,
      },
      {
        caption: { ar: "أدوات النحالين", en: "Beekeeper tools" },
        desktop: BEEKING_TOOLS_DESKTOP,
        mobile: BEEKING_TOOLS_MOBILE,
      },
      {
        caption: { ar: "السلة", en: "Cart" },
        desktop: BEEKING_CART_DESKTOP,
        mobile: BEEKING_CART_MOBILE,
      },
    ],
  },
];
export const MORE_WORK = [
  {
    href: "https://github.com/zeyadsleem/whatsapp-gateway",
    name: { en: "WhatsApp Gateway for Shops", ar: "بوابة واتساب للمتاجر" },
    sum: {
      en: "Order notifications for 50–100+ shops. Message bodies never stored.",
      ar: "إشعارات طلبات لـ50–100+ متجر. نصوص الرسائل ما بتتخزنش.",
    },
  },
  {
    href: "https://zeyadsleem.github.io/arabic-cs-library/",
    name: { en: "Arabic CS Library", ar: "المكتبة العربية لعلوم الحاسوب" },
    sum: { en: "18+ CS books in Arabic, free.", ar: "أكثر من 18 كتاب علوم حاسوب بالعربية، مجانًا." },
  },
];
export const CAPABILITIES = [
  {
    title: { en: "Booking & payments", ar: "حجز ومدفوعات" },
    tag: {
      en: "Clients book and pay without calling you.",
      ar: "العميل بيحجز وبيدفع من غير ما يتصل بيك.",
    },
  },
  {
    title: { en: "Online stores", ar: "متاجر إلكترونية" },
    tag: { en: "A store that sells from the phone first.", ar: "متجر بيبيع من الموبايل أولًا." },
  },
  {
    title: { en: "Operations & dashboards", ar: "تشغيل ولوحات تحكم" },
    tag: { en: "Your team’s day, organized in one place.", ar: "يوم فريقك كله منظم في مكان واحد." },
  },
  {
    title: { en: "Launch & follow-up", ar: "إطلاق ومتابعة" },
    tag: {
      en: "Shipped, tested, and watched after launch.",
      ar: "بيتنشر وبيتختبر وبيتتابع بعد الإطلاق.",
    },
  },
];

// Exhaustive truthful skills, mirroring Nafzly (20 tags) + Mostaql profile,
// plus SvelteKit/Expo/GitHub/SQL which the platforms have no tags for.
export const SKILLS = [
  "TypeScript",
  "JavaScript",
  "Go",
  "Node.js",
  "React",
  "Next.js",
  "Svelte",
  "SvelteKit",
  "React Native",
  "Expo",
  "REST API",
  "PostgreSQL",
  "SQL",
  "Docker",
  "Git",
  "GitHub",
  "CI/CD",
  "Cloudflare",
  "Linux",
  "Figma",
  "UI/UX",
  "AI integration",
  "AI automation",
  "Software testing",
];
