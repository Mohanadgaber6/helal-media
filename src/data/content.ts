import {
  ContactPhoneNumber,
  DesignClientCaseStudy,
  DesignShowcaseBox,
  Locale,
  ServiceItem,
  VideoIndustryGroup,
  WebsiteCaseStudy,
  WhyChooseUsItem,
  WorkFolderItem,
} from "./types";

export const SUPPORTED_LOCALES: Locale[] = ["en", "ar"];
export const DEFAULT_LOCALE: Locale = "en";

export function isValidLocale(lang: string): lang is Locale {
  return lang === "en" || lang === "ar";
}

/**
 * Centralized Business Contact & Social Configuration
 * Single source of truth across Header, Footer, Contact Page, and API.
 */
export const BUSINESS_CONFIG = {
  brandName: "Helal Media Production",
  shortBrandName: "Helal Media",
  officialSlogan: {
    en: "التسويق ملوش كتالوج",
    ar: "التسويق ملوش كتالوج",
  },
  email: "helal.media0@gmail.com",
  phones: [
    {
      raw: "+201055515576",
      display: "+201055515576",
      telHref: "tel:+201055515576",
      hasWhatsApp: true,
      whatsappHref: "https://wa.me/201055515576",
    },
    {
      raw: "+201080645590",
      display: "+201080645590",
      telHref: "tel:+201080645590",
      hasWhatsApp: false,
    },
  ] as ContactPhoneNumber[],
  /**
   * Official Helal Media Production social media accounts.
   * Centralized single source of truth used across Footer and Contact Page (EN & AR).
   */
  socials: {
    instagram:
      "https://www.instagram.com/helal.media.production?vrfl=MW5ucWQzeHVtdjV2OQ==",
    facebook: "https://www.facebook.com/share/1Fku98K1qm/",
    instagramLabel: "Helal Media on Instagram",
    facebookLabel: "Helal Media on Facebook",
  },
  /**
   * Primary WhatsApp business contact URL (reuses configured primary WhatsApp number +201055515576).
   */
  whatsappUrl:
    process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://wa.me/201055515576",
  availability: {
    en: "",
    ar: "",
  },
} as const;

/**
 * Canonical 8 Official Services Dataset
 * Shared across:
 * 1) Full Services Page (ordered 1..8 per Section 4)
 * 2) Homepage Services Preview (Left: Branding, Center: Social Media Management, Right: Content Strategy per Section 3.3)
 * 3) Contact Form Service Dropdown (ordered per Section 9)
 */
export const CANONICAL_SERVICES_MAP: Record<string, ServiceItem> = {
  "social-media-management": {
    id: "social-media-management",
    slug: "social-media-management",
    iconKey: "social-media",
    title: {
      en: "Social Media Management",
      ar: "إدارة وسائل التواصل الاجتماعي",
    },
    description: {
      en: "We plan, create, and manage content that keeps your brand active, grows your community, and turns followers into loyal customers.",
      ar: "نخطط للمحتوى ونصنعه وندير حساباتك بما يحافظ على حضور علامتك التجارية، وينمّي مجتمعك، ويحوّل المتابعين إلى عملاء أوفياء.",
    },
  },
  branding: {
    id: "branding",
    slug: "branding",
    iconKey: "branding",
    title: {
      en: "Branding",
      ar: "بناء الهوية التجارية",
    },
    description: {
      en: "We build brand identities that make your business easy to recognize, hard to forget, and consistent in everything your audience sees.",
      ar: "نصنع هويات تجارية تجعل علامتك سهلة التمييز، وصعبة النسيان، ومتسقة في كل ما يراه جمهورك.",
    },
  },
  "content-strategy": {
    id: "content-strategy",
    slug: "content-strategy",
    iconKey: "content-strategy",
    title: {
      en: "Content Strategy",
      ar: "استراتيجية المحتوى",
    },
    description: {
      en: "Content plans, ideas, and scripts built around your audience, so every post has a purpose and a place in your bigger story.",
      ar: "نضع خطط المحتوى والأفكار والسيناريوهات بناءً على فهم جمهورك، ليكون لكل منشور هدف واضح ودور في قصة علامتك التجارية.",
    },
  },
  "graphic-design": {
    id: "graphic-design",
    slug: "graphic-design",
    iconKey: "graphic-design",
    title: {
      en: "Graphic Design",
      ar: "التصميم الجرافيكي",
    },
    description: {
      en: "Creative visuals for social media, ads, and print that match your brand’s voice and make people stop scrolling.",
      ar: "نصمم مواد بصرية مبتكرة للسوشيال ميديا والإعلانات والمطبوعات، تعكس شخصية علامتك وتلفت الانتباه.",
    },
  },
  "media-production": {
    id: "media-production",
    slug: "media-production",
    iconKey: "media-production",
    title: {
      en: "Media Production",
      ar: "الإنتاج الإعلامي",
    },
    description: {
      en: "Professional photography and video production that tells your brand’s story and brings your ideas to life on screen.",
      ar: "نقدم تصويرًا فوتوغرافيًا وإنتاج فيديو احترافيًا يروي قصة علامتك ويحوّل أفكارك إلى مشاهد مؤثرة.",
    },
  },
  "video-editing": {
    id: "video-editing",
    slug: "video-editing",
    iconKey: "video-editing",
    title: {
      en: "Video Editing",
      ar: "مونتاج الفيديو",
    },
    description: {
      en: "Reels, ads, and brand videos edited with rhythm and style, so your story holds attention from the first second to the last.",
      ar: "ننتج مونتاجًا جذابًا للريلز والإعلانات وفيديوهات العلامات التجارية، بإيقاع وأسلوب يحافظان على انتباه المشاهد من البداية للنهاية.",
    },
  },
  "web-development": {
    id: "web-development",
    slug: "web-development",
    iconKey: "web-development",
    title: {
      en: "Web Development",
      ar: "تطوير المواقع الإلكترونية",
    },
    description: {
      en: "We design and build fast, responsive websites that look great on every device and guide visitors toward taking action",
      ar: "نصمم ونطوّر مواقع سريعة ومتجاوبة تعمل بكفاءة على مختلف الأجهزة وتساعد زوارك على اتخاذ الخطوة التالية.",
    },
  },
  "paid-ads": {
    id: "paid-ads",
    slug: "paid-ads",
    iconKey: "paid-ads",
    title: {
      en: "Paid Ads",
      ar: "الإعلانات المدفوعة",
    },
    description: {
      en: "We plan and run targeted campaigns on all major platforms, tracked and optimized to bring you measurable results.",
      ar: "نخطط وندير حملات إعلانية مستهدفة على المنصات الرئيسية، ونتابع أداءها ونحسّنه لتحقيق نتائج قابلة للقياس.",
    },
  },
};

/**
 * Section 4: Full Services Page exact ordered list (8 services)
 */
export const SERVICES_PAGE_ORDER: ServiceItem[] = [
  CANONICAL_SERVICES_MAP["social-media-management"],
  CANONICAL_SERVICES_MAP["branding"],
  CANONICAL_SERVICES_MAP["content-strategy"],
  CANONICAL_SERVICES_MAP["graphic-design"],
  CANONICAL_SERVICES_MAP["media-production"],
  CANONICAL_SERVICES_MAP["video-editing"],
  CANONICAL_SERVICES_MAP["web-development"],
  CANONICAL_SERVICES_MAP["paid-ads"],
];

/**
 * Section 3.3: Homepage Featured Services (Exact Left / Center / Right placement)
 * LEFT — Branding
 * CENTER — Social Media Management (focal point, larger and closer)
 * RIGHT — Content Strategy
 */
export const HOME_FEATURED_SERVICES = {
  left: CANONICAL_SERVICES_MAP["branding"],
  center: CANONICAL_SERVICES_MAP["social-media-management"],
  right: CANONICAL_SERVICES_MAP["content-strategy"],
};

/**
 * Section 9: Contact Form Dropdown Options (Exact 8 services in specified order)
 */
export const CONTACT_DROPDOWN_SERVICES: ServiceItem[] = [
  CANONICAL_SERVICES_MAP["branding"],
  CANONICAL_SERVICES_MAP["social-media-management"],
  CANONICAL_SERVICES_MAP["content-strategy"],
  CANONICAL_SERVICES_MAP["graphic-design"],
  CANONICAL_SERVICES_MAP["media-production"],
  CANONICAL_SERVICES_MAP["video-editing"],
  CANONICAL_SERVICES_MAP["web-development"],
  CANONICAL_SERVICES_MAP["paid-ads"],
];

/**
 * Section 3.4 & Section 5: Three Portfolio Folders (Triangle Geometry)
 */
export const WORK_FOLDERS: WorkFolderItem[] = [
  {
    id: "designs",
    slug: "designs",
    position: "top-left",
    title: {
      en: "Designs",
      ar: "التصميمات",
    },
    subtitle: {
      en: "Social and brand creative made for every industry.",
      ar: "محتوى بصري للسوشيال ميديا وهوية العلامات التجارية في مختلف المجالات.",
    },
    href: "/work/designs",
    countLabel: {
      en: "05 Case Studies · 24 Visuals",
      ar: "05 دراسات حالة · 24 تصميمًا",
    },
  },
  {
    id: "videos",
    slug: "videos",
    position: "top-right",
    title: {
      en: "Videos",
      ar: "الفيديوهات",
    },
    subtitle: {
      en: "Reels and brand films that tell each client’s story.",
      ar: "ريلز وأفلام للعلامات التجارية تحكي قصة كل عميل.",
    },
    href: "/work/videos",
    countLabel: {
      en: "05 Industries · 23 Films",
      ar: "05 قطاعات · 23 فيديو",
    },
  },
  {
    id: "websites",
    slug: "websites",
    position: "bottom-center",
    title: {
      en: "Websites",
      ar: "المواقع الإلكترونية",
    },
    subtitle: {
      en: "Live websites, built around each client’s needs.",
      ar: "مواقع حقيقية صُممت وفقًا لاحتياجات كل عميل.",
    },
    href: "/work/websites",
    countLabel: {
      en: "Web Design & Development",
      ar: "تصميم وتطوير المواقع الإلكترونية",
    },
  },
];

/**
 * Section 3.5: Why Choose Us — Four Interactive Reveal Cards
 */
export const WHY_CHOOSE_US_CARDS: WhyChooseUsItem[] = [
  {
    id: "no-templates",
    iconKey: "bespoke",
    title: {
      en: "No templates",
      ar: "بدون قوالب جاهزة",
    },
    description: {
      en: "Every strategy is built around your brand, never copied.",
      ar: "نصمم كل استراتيجية خصيصًا لعلامتك التجارية، دون نسخ أو تكرار.",
    },
  },
  {
    id: "everything-under-one-roof",
    iconKey: "roof",
    title: {
      en: "Everything under one roof",
      ar: "كل الخدمات تحت سقف واحد",
    },
    description: {
      en: "Strategy, design, production, and ads, from one team.",
      ar: "الاستراتيجية والتصميم والإنتاج والإعلانات، من خلال فريق واحد.",
    },
  },
  {
    id: "we-learn-your-brand-first",
    iconKey: "discovery",
    title: {
      en: "We learn your brand first",
      ar: "نفهم علامتك أولًا",
    },
    description: {
      en: "We understand your audience, then we create.",
      ar: "نتعرف على جمهورك ونفهم احتياجاته، ثم نبدأ في الإبداع.",
    },
  },
  {
    id: "built-to-drive-action",
    iconKey: "action",
    title: {
      en: "Built to drive action",
      ar: "إبداع يحقق نتائج",
    },
    description: {
      en: "Every idea has a goal: attention, trust, or sales.",
      ar: "كل فكرة لها هدف: جذب الانتباه، أو بناء الثقة، أو زيادة المبيعات.",
    },
  },
];

/**
 * Section 6: Designs Case-Study Collection (5 Named Clients, 24 Images)
 */
export const DESIGN_CLIENTS: DesignClientCaseStudy[] = [
  {
    id: "client-1-dr-mohamed-ismail",
    slug: "dr-mohamed-ismail-dental-clinics",
    name: "Dr. Mohamed Ismail Dental Clinics",
    description: {
      en: "Design creative for a dental expert — bold, trustworthy visuals built to stop the scroll.",
      ar: "تصميمات إبداعية لخبير طب الأسنان — مرئيات جريئة وموثوقة صُممت لتلفت الانتباه وتستوقف المتصفح.",
    },
    industryKey: "health-care",
    categoryChips: {
      en: ["Health Care", "Social Media"],
      ar: ["الرعاية الصحية", "وسائل التواصل الاجتماعي"],
    },
    designerName: "Ahmed Maroof",
    creditPrefix: {
      en: "Designed By /",
      ar: "تصميم /",
    },
    creditFull: {
      en: "Designed By / Ahmed Maroof",
      ar: "تصميم / Ahmed Maroof",
    },
    assetIds: [
      "design-dr-mohamed-1",
      "design-dr-mohamed-2",
      "design-dr-mohamed-3",
      "design-dr-mohamed-4",
      "design-dr-mohamed-5",
    ],
  },
  {
    id: "client-2-ogien-dental",
    slug: "ogien-dental-clinic",
    name: "Ogien Dental Clinic",
    description: {
      en: "Kids’ dental clinic campaign creative — bright, friendly visuals built to earn parents’ trust.",
      ar: "حملة إبداعية لعيادة أسنان الأطفال — مرئيات مشرقة وودودة صُممت لكسب ثقة الآباء والأمهات.",
    },
    industryKey: "health-care",
    categoryChips: {
      en: ["Health Care", "Social Media"],
      ar: ["الرعاية الصحية", "وسائل التواصل الاجتماعي"],
    },
    designerName: "Omar Abdelrahim",
    creditPrefix: {
      en: "Designed By /",
      ar: "تصميم /",
    },
    creditFull: {
      en: "Designed By / Omar Abdelrahim",
      ar: "تصميم / Omar Abdelrahim",
    },
    assetIds: [
      "design-ogien-1",
      "design-ogien-2",
      "design-ogien-3",
      "design-ogien-4",
      "design-ogien-5",
    ],
  },
  {
    id: "client-3-fast-way",
    slug: "fast-way",
    name: "Fast Way",
    description: {
      en: "Shipping company social media designs — bold, fast-moving visuals built to earn businesses’ trust.",
      ar: "تصميمات سوشيال ميديا لشركة شحن — مرئيات جريئة وحيوية صُممت لكسب ثقة الشركات والأعمال.",
    },
    industryKey: "shipping",
    categoryChips: {
      en: ["Shipping", "Social Media"],
      ar: ["الشحن", "وسائل التواصل الاجتماعي"],
    },
    designerName: "Ahmed Maroof",
    creditPrefix: {
      en: "Designed By /",
      ar: "تصميم /",
    },
    creditFull: {
      en: "Designed By / Ahmed Maroof",
      ar: "تصميم / Ahmed Maroof",
    },
    assetIds: [
      "design-fast-way-1",
      "design-fast-way-2",
      "design-fast-way-3",
      "design-fast-way-4",
      "design-fast-way-5",
    ],
  },
  {
    id: "client-4-galaxy-swimming",
    slug: "galaxy-swimming-academy",
    name: "Galaxy Swimming Academy",
    description: {
      en: "designs dynamic, motivating visuals built to turn passion into performance.",
      ar: "تصميمات ديناميكية ومحفّزة صُممت لتحويل الشغف الرياضي إلى أداء متميز.",
    },
    industryKey: "sports",
    categoryChips: {
      en: ["Sports", "Social Media"],
      ar: ["الرياضة", "وسائل التواصل الاجتماعي"],
    },
    designerName: "Ahmed Maroof",
    creditPrefix: {
      en: "Designed By /",
      ar: "تصميم /",
    },
    creditFull: {
      en: "Designed By / Ahmed Maroof",
      ar: "تصميم / Ahmed Maroof",
    },
    assetIds: [
      "design-galaxy-1",
      "design-galaxy-2",
      "design-galaxy-3",
      "design-galaxy-4",
    ],
  },
  {
    id: "client-5-yadawy",
    slug: "yadawy",
    name: "Yadawy",
    description: {
      en: "Handwoven kilim brand designs — rich, authentic posts built to make every knot a story worth telling.",
      ar: "تصميمات لعلامة كليم يدوي الصنع — منشورات غنية وأصيلة تجعل من كل عقدة حكاية تستحق أن تُروى.",
    },
    industryKey: "home-decor",
    categoryChips: {
      en: ["Home Decor", "Social Media"],
      ar: ["ديكور المنزل", "وسائل التواصل الاجتماعي"],
    },
    designerName: "Ahmed Maroof",
    creditPrefix: {
      en: "Designed By /",
      ar: "تصميم /",
    },
    creditFull: {
      en: "Designed By / Ahmed Maroof",
      ar: "تصميم / Ahmed Maroof",
    },
    assetIds: [
      "design-yadawy-1",
      "design-yadawy-2",
      "design-yadawy-3",
      "design-yadawy-4",
      "design-yadawy-5",
    ],
  },
];

/**
 * Interactive Design Showcase Boxes (5 Curated Motion Galleries, 34 Design Assets)
 * Modeled on https://naeladvertising.ae/web-design/ per Google Doc Item 12.
 */
export const DESIGN_SHOWCASE_BOXES: DesignShowcaseBox[] = [
  {
    "id": "showcase-box-1-drive-apparel",
    "slug": "drive-apparel",
    "eyebrow": {
      "en": "01 / APPAREL",
      "ar": "01 / الأزياء والملابس"
    },
    "title": {
      "en": "Apparel & Modest Fashion Campaigns",
      "ar": "حملات الأزياء والملابس العصرية"
    },
    "variant": "arc-3d",
    "assetIds": [
      "drive-apparel-1",
      "drive-apparel-2",
      "drive-apparel-3",
      "drive-apparel-4",
      "drive-apparel-5",
      "drive-apparel-6",
      "drive-apparel-7",
      "drive-apparel-8"
    ]
  },
  {
    "id": "showcase-box-2-drive-automotive",
    "slug": "drive-automotive",
    "eyebrow": {
      "en": "02 / AUTOMOTIVE",
      "ar": "02 / السيارات"
    },
    "title": {
      "en": "Automotive Care & Performance Creatives",
      "ar": "تصميمات إبداعية لقطاع السيارات والعناية بها"
    },
    "variant": "arc-3d",
    "assetIds": [
      "drive-automotive-1",
      "drive-automotive-2",
      "drive-automotive-3",
      "drive-automotive-4",
      "drive-automotive-5",
      "drive-automotive-6",
      "drive-automotive-7",
      "drive-automotive-8",
      "drive-automotive-9",
      "drive-automotive-10",
      "drive-automotive-11",
      "drive-automotive-12",
      "drive-automotive-13",
      "drive-automotive-14",
      "drive-automotive-15",
      "drive-automotive-16",
      "drive-automotive-17",
      "drive-automotive-18",
      "drive-automotive-19",
      "drive-automotive-20"
    ]
  },
  {
    "id": "showcase-box-3-drive-food-beverage",
    "slug": "drive-food-beverage",
    "eyebrow": {
      "en": "03 / FOOD & BEVERAGE",
      "ar": "03 / المطاعم والكافيهات"
    },
    "title": {
      "en": "Restaurants, Cafes & Culinary Campaigns",
      "ar": "حملات المطاعم والكافيهات والمأكولات"
    },
    "variant": "arc-3d",
    "assetIds": [
      "drive-food-beverage-1",
      "drive-food-beverage-2",
      "drive-food-beverage-3",
      "drive-food-beverage-4",
      "drive-food-beverage-5",
      "drive-food-beverage-6",
      "drive-food-beverage-7",
      "drive-food-beverage-8",
      "drive-food-beverage-9",
      "drive-food-beverage-10",
      "drive-food-beverage-11",
      "drive-food-beverage-12",
      "drive-food-beverage-13",
      "drive-food-beverage-14",
      "drive-food-beverage-15",
      "drive-food-beverage-16",
      "drive-food-beverage-17",
      "drive-food-beverage-18",
      "drive-food-beverage-19",
      "drive-food-beverage-20",
      "drive-food-beverage-21",
      "drive-food-beverage-22",
      "drive-food-beverage-23",
      "drive-food-beverage-24",
      "drive-food-beverage-25",
      "drive-food-beverage-26",
      "drive-food-beverage-27",
      "drive-food-beverage-28",
      "drive-food-beverage-29",
      "drive-food-beverage-30",
      "drive-food-beverage-31",
      "drive-food-beverage-32",
      "drive-food-beverage-33",
      "drive-food-beverage-34",
      "drive-food-beverage-35",
      "drive-food-beverage-36",
      "drive-food-beverage-37",
      "drive-food-beverage-38",
      "drive-food-beverage-39",
      "drive-food-beverage-40",
      "drive-food-beverage-41",
      "drive-food-beverage-42",
      "drive-food-beverage-43",
      "drive-food-beverage-44",
      "drive-food-beverage-45",
      "drive-food-beverage-46",
      "drive-food-beverage-47",
      "drive-food-beverage-48",
      "drive-food-beverage-49",
      "drive-food-beverage-50",
      "drive-food-beverage-51",
      "drive-food-beverage-52"
    ]
  },
  {
    "id": "showcase-box-4-drive-fragrance-care",
    "slug": "drive-fragrance-care",
    "eyebrow": {
      "en": "04 / FRAGRANCE & PERSONAL CARE",
      "ar": "04 / العطور والعناية الشخصية"
    },
    "title": {
      "en": "Fragrance, Skincare & Personal Care",
      "ar": "تصميمات العطور والتجميل والعناية الشخصية"
    },
    "variant": "arc-3d",
    "assetIds": [
      "drive-fragrance-care-1",
      "drive-fragrance-care-2",
      "drive-fragrance-care-3",
      "drive-fragrance-care-4",
      "drive-fragrance-care-5",
      "drive-fragrance-care-6",
      "drive-fragrance-care-7",
      "drive-fragrance-care-8",
      "drive-fragrance-care-9",
      "drive-fragrance-care-10",
      "drive-fragrance-care-11",
      "drive-fragrance-care-12",
      "drive-fragrance-care-13",
      "drive-fragrance-care-14",
      "drive-fragrance-care-15",
      "drive-fragrance-care-16",
      "drive-fragrance-care-17",
      "drive-fragrance-care-18",
      "drive-fragrance-care-19",
      "drive-fragrance-care-20",
      "drive-fragrance-care-21",
      "drive-fragrance-care-22",
      "drive-fragrance-care-23",
      "drive-fragrance-care-24",
      "drive-fragrance-care-25",
      "drive-fragrance-care-26",
      "drive-fragrance-care-27",
      "drive-fragrance-care-28",
      "drive-fragrance-care-29",
      "drive-fragrance-care-30",
      "drive-fragrance-care-31",
      "drive-fragrance-care-32"
    ]
  },
  {
    "id": "showcase-box-5-drive-furniture",
    "slug": "drive-furniture",
    "eyebrow": {
      "en": "05 / FURNITURE",
      "ar": "05 / الأثاث والديكور"
    },
    "title": {
      "en": "Furniture & Interior Design Campaigns",
      "ar": "تصميمات الأثاث والديكور المنزلي"
    },
    "variant": "arc-3d",
    "assetIds": [
      "drive-furniture-1",
      "drive-furniture-2",
      "drive-furniture-3",
      "drive-furniture-4",
      "drive-furniture-5",
      "drive-furniture-6",
      "drive-furniture-7",
      "drive-furniture-8",
      "drive-furniture-9",
      "drive-furniture-10",
      "drive-furniture-11",
      "drive-furniture-12",
      "drive-furniture-13",
      "drive-furniture-14",
      "drive-furniture-15",
      "drive-furniture-16",
      "drive-furniture-17",
      "drive-furniture-18",
      "drive-furniture-19",
      "drive-furniture-20",
      "drive-furniture-21",
      "drive-furniture-22",
      "drive-furniture-23",
      "drive-furniture-24",
      "drive-furniture-25",
      "drive-furniture-26",
      "drive-furniture-27",
      "drive-furniture-28",
      "drive-furniture-29",
      "drive-furniture-30",
      "drive-furniture-31",
      "drive-furniture-32",
      "drive-furniture-33",
      "drive-furniture-34",
      "drive-furniture-35"
    ]
  },
  {
    "id": "showcase-box-6-drive-gym",
    "slug": "drive-gym",
    "eyebrow": {
      "en": "06 / FITNESS & GYM",
      "ar": "06 / اللياقة البدنية والرياضة"
    },
    "title": {
      "en": "Fitness Clubs & Athletic Motivation",
      "ar": "تصميمات أندية اللياقة البدنية والرياضة"
    },
    "variant": "arc-3d",
    "assetIds": [
      "drive-gym-1",
      "drive-gym-2",
      "drive-gym-3",
      "drive-gym-4",
      "drive-gym-5",
      "drive-gym-6",
      "drive-gym-7",
      "drive-gym-8",
      "drive-gym-9",
      "drive-gym-10",
      "drive-gym-11",
      "drive-gym-12",
      "drive-gym-13",
      "drive-gym-14",
      "drive-gym-15",
      "drive-gym-16",
      "drive-gym-17",
      "drive-gym-18",
      "drive-gym-19",
      "drive-gym-20",
      "drive-gym-21",
      "drive-gym-22",
      "drive-gym-23",
      "drive-gym-24",
      "drive-gym-25",
      "drive-gym-26",
      "drive-gym-27"
    ]
  },
  {
    "id": "showcase-box-7-drive-health-care",
    "slug": "drive-health-care",
    "eyebrow": {
      "en": "07 / HEALTH CARE",
      "ar": "07 / الرعاية الصحية والطبية"
    },
    "title": {
      "en": "Medical Clinics, Dental, Nutrition & Labs",
      "ar": "تصميمات العيادات الطبية والأسنان والتغذية والتحاليل"
    },
    "variant": "arc-3d",
    "assetIds": [
      "drive-health-care-1",
      "drive-health-care-2",
      "drive-health-care-3",
      "drive-health-care-4",
      "drive-health-care-5",
      "drive-health-care-6",
      "drive-health-care-7",
      "drive-health-care-8",
      "drive-health-care-9",
      "drive-health-care-10",
      "drive-health-care-11",
      "drive-health-care-12",
      "drive-health-care-13",
      "drive-health-care-14",
      "drive-health-care-15",
      "drive-health-care-16",
      "drive-health-care-17",
      "drive-health-care-18",
      "drive-health-care-19",
      "drive-health-care-20",
      "drive-health-care-21",
      "drive-health-care-22",
      "drive-health-care-23",
      "drive-health-care-24",
      "drive-health-care-25",
      "drive-health-care-26",
      "drive-health-care-27",
      "drive-health-care-28",
      "drive-health-care-29",
      "drive-health-care-30",
      "drive-health-care-31",
      "drive-health-care-32",
      "drive-health-care-33",
      "drive-health-care-34",
      "drive-health-care-35",
      "drive-health-care-36",
      "drive-health-care-37",
      "drive-health-care-38",
      "drive-health-care-39",
      "drive-health-care-40",
      "drive-health-care-41",
      "drive-health-care-42",
      "drive-health-care-43",
      "drive-health-care-44",
      "drive-health-care-45",
      "drive-health-care-46",
      "drive-health-care-47",
      "drive-health-care-48",
      "drive-health-care-49",
      "drive-health-care-50",
      "drive-health-care-51",
      "drive-health-care-52",
      "drive-health-care-53",
      "drive-health-care-54",
      "drive-health-care-55",
      "drive-health-care-56",
      "drive-health-care-57",
      "drive-health-care-58",
      "drive-health-care-59",
      "drive-health-care-60",
      "drive-health-care-61",
      "drive-health-care-62",
      "drive-health-care-63",
      "drive-health-care-64",
      "drive-health-care-65",
      "drive-health-care-66",
      "drive-health-care-67",
      "drive-health-care-68",
      "drive-health-care-69",
      "drive-health-care-70",
      "drive-health-care-71",
      "drive-health-care-72",
      "drive-health-care-73",
      "drive-health-care-74",
      "drive-health-care-75",
      "drive-health-care-76",
      "drive-health-care-77",
      "drive-health-care-78",
      "drive-health-care-79",
      "drive-health-care-80",
      "drive-health-care-81",
      "drive-health-care-82",
      "drive-health-care-83",
      "drive-health-care-84",
      "drive-health-care-85",
      "drive-health-care-86",
      "drive-health-care-87",
      "drive-health-care-88",
      "drive-health-care-89"
    ]
  },
  {
    "id": "showcase-box-8-drive-logistics",
    "slug": "drive-logistics",
    "eyebrow": {
      "en": "08 / LOGISTIC SERVICE",
      "ar": "08 / الخدمات اللوجستية"
    },
    "title": {
      "en": "International Logistics & Freight",
      "ar": "تصميمات الخدمات اللوجستية والشحن الدولي"
    },
    "variant": "arc-3d",
    "assetIds": [
      "drive-logistics-1",
      "drive-logistics-2",
      "drive-logistics-3",
      "drive-logistics-4",
      "drive-logistics-5",
      "drive-logistics-6",
      "drive-logistics-7",
      "drive-logistics-8",
      "drive-logistics-9",
      "drive-logistics-10"
    ]
  },
  {
    "id": "showcase-box-9-drive-education",
    "slug": "drive-education",
    "eyebrow": {
      "en": "09 / ONLINE EDUCATION",
      "ar": "09 / التعليم الأكاديمي"
    },
    "title": {
      "en": "Academies & Online Learning Platforms",
      "ar": "تصميمات الأكاديميات ومنصات التعليم"
    },
    "variant": "arc-3d",
    "assetIds": [
      "drive-education-1",
      "drive-education-2",
      "drive-education-3",
      "drive-education-4",
      "drive-education-5",
      "drive-education-6",
      "drive-education-7",
      "drive-education-8",
      "drive-education-9",
      "drive-education-10",
      "drive-education-11",
      "drive-education-12",
      "drive-education-13",
      "drive-education-14",
      "drive-education-15",
      "drive-education-16",
      "drive-education-17",
      "drive-education-18",
      "drive-education-19",
      "drive-education-20",
      "drive-education-21",
      "drive-education-22",
      "drive-education-23",
      "drive-education-24",
      "drive-education-25",
      "drive-education-26",
      "drive-education-27",
      "drive-education-28",
      "drive-education-29",
      "drive-education-30",
      "drive-education-31",
      "drive-education-32",
      "drive-education-33",
      "drive-education-34",
      "drive-education-35",
      "drive-education-36"
    ]
  },
  {
    "id": "showcase-box-10-drive-real-estate",
    "slug": "drive-real-estate",
    "eyebrow": {
      "en": "10 / REAL ESTATE",
      "ar": "10 / العقارات"
    },
    "title": {
      "en": "Real Estate & Property Developments",
      "ar": "تصميمات التطوير العقاري والمشاريع السكنية"
    },
    "variant": "arc-3d",
    "assetIds": [
      "drive-real-estate-1",
      "drive-real-estate-2",
      "drive-real-estate-3",
      "drive-real-estate-4",
      "drive-real-estate-5",
      "drive-real-estate-6",
      "drive-real-estate-7",
      "drive-real-estate-8",
      "drive-real-estate-9",
      "drive-real-estate-10",
      "drive-real-estate-11",
      "drive-real-estate-12"
    ]
  },
  {
    "id": "showcase-box-11-drive-shipping",
    "slug": "drive-shipping",
    "eyebrow": {
      "en": "11 / SHIPPING",
      "ar": "11 / الشحن والتوصيل"
    },
    "title": {
      "en": "Express Shipping & Delivery Solutions",
      "ar": "تصميمات شركات الشحن والتوصيل السريع"
    },
    "variant": "arc-3d",
    "assetIds": [
      "drive-shipping-1",
      "drive-shipping-2",
      "drive-shipping-3",
      "drive-shipping-4",
      "drive-shipping-5",
      "drive-shipping-6",
      "drive-shipping-7",
      "drive-shipping-8",
      "drive-shipping-9",
      "drive-shipping-10"
    ]
  },
  {
    "id": "showcase-box-12-drive-sports",
    "slug": "drive-sports",
    "eyebrow": {
      "en": "12 / SPORTS",
      "ar": "12 / الأكاديميات الرياضية"
    },
    "title": {
      "en": "Sports Academies & Swimming Clubs",
      "ar": "تصميمات الأكاديميات الرياضية والسباحة"
    },
    "variant": "arc-3d",
    "assetIds": [
      "drive-sports-1",
      "drive-sports-2",
      "drive-sports-3",
      "drive-sports-4",
      "drive-sports-5",
      "drive-sports-6"
    ]
  }
];

export const TOTAL_SHOWCASE_DESIGN_COUNT = DESIGN_SHOWCASE_BOXES.reduce(
  (sum, box) => sum + box.assetIds.length,
  0
);

export const HELAL_INTRO_VIDEO = {
  id: "video-helal-intro-1",
  heading: {
    en: "HELAL Media",
    ar: "HELAL Media",
  },
  paragraphs: {
    en: [
      "At Helal Media, we don’t just edit videos.",
      "Every brand has its own way, and we find yours.",
      "We turn it into a story that grabs attention from the first second.",
    ],
    ar: [
      "في هلال ميديا، إحنا مش مجرد بنمنتج فيديوهات.",
      "كل براند ليه طابعه الخاص، وإحنا بنعرف إزاي نبرزه.",
      "بنحوّل هويته لقصة تشد الانتباه من أول ثانية.",
    ],
  },
} as const;

/**
 * Section 7: Videos Case-Study Collection (5 Industry Groups, 22 Client Videos + 1 HELAL Media Intro Video)
 */
export const VIDEO_INDUSTRY_GROUPS: VideoIndustryGroup[] = [
  {
    id: "video-group-1-health-care",
    slug: "health-care",
    title: {
      en: "Health Care",
      ar: "الرعاية الصحية",
    },
    editorialNote: {
      en: "Human-centered medical storytelling and reels designed to build patient confidence and clarity.",
      ar: "قصص مرئية وريلز في قطاع الرعاية الصحية مصممة لبناء ثقة المرضى وتقديم المعلومة بوضوح.",
    },
    assetIds: [
      "video-health-care-6",
      "video-health-care-7",
      "video-health-care-1",
      "video-health-care-2",
      "video-health-care-3",
      "video-health-care-4",
      "video-health-care-5",
      "video-health-care-8",
    ],
  },
  {
    id: "video-group-2-shipping",
    slug: "shipping",
    title: {
      en: "Shipping",
      ar: "الشحن",
    },
    editorialNote: {
      en: "High-tempo commercial reels capturing speed, reliability, and operational momentum.",
      ar: "ريلز وفيديوهات إعلانية بإيقاع سريع يعكس الدقة والسرعة والاعتمادية في خدمات الشحن.",
    },
    assetIds: [
      "video-shipping-1",
      "video-shipping-2",
      "video-shipping-3",
      "video-shipping-4",
    ],
  },
  {
    id: "video-group-3-sports",
    slug: "sports",
    title: {
      en: "Sports",
      ar: "الرياضة",
    },
    editorialNote: {
      en: "Kinetic athletic edits that translate training discipline and energy to the screen.",
      ar: "مونتاج رياضي مفعم بالحركة والطاقة يترجم شغف التدريب والإنجاز إلى مشاهد ملهمة.",
    },
    assetIds: [
      "video-sports-1",
      "video-sports-2",
      "video-sports-3",
      "video-sports-4",
    ],
  },
  {
    id: "video-group-4-home-decor",
    slug: "home-decor",
    title: {
      en: "Home Decor",
      ar: "ديكور المنزل",
    },
    editorialNote: {
      en: "Tactile, atmospheric brand films highlighting craftsmanship, texture, and warm living spaces.",
      ar: "أفلام قصيرة تبرز تفاصيل الحرفية اليدوية ودفء المساحات المنزلية وأصالة التصميم.",
    },
    assetIds: [
      "video-home-decor-1",
      "video-home-decor-2",
      "video-home-decor-3",
      "video-home-decor-4",
    ],
  },
  {
    id: "video-group-5-ai-characters",
    slug: "ai-characters",
    title: {
      en: "AI Content Production",
      ar: "إنتاج المحتوى بالذكاء الاصطناعي",
    },
    editorialNote: {
      en: "AI-assisted content creation, video production, and creative storytelling blending generative visuals with narrative direction.",
      ar: "صناعة محتوى وإنتاج مرئي بالذكاء الاصطناعي يجمع بين الإبداع البصري والإخراج القصصي المؤثر.",
    },
    assetIds: [
      "video-ai-characters-1",
      "video-ai-characters-2",
      "video-ai-characters-3",
    ],
  },
  {
    id: "video-group-6-motion-graphics",
    slug: "motion-graphics",
    title: {
      en: "Motion Graphics",
      ar: "موشن جرافيك",
    },
    editorialNote: {
      en: "Dynamic 2D/3D motion graphics and kinetic visual storytelling engineered to simplify complex messages and captivate audiences.",
      ar: "أعمال موشن جرافيك احترافية وتحريك إبداعي يبسّط الأفكار المعقدة ويجذب انتباه الجمهور من اللحظة الأولى.",
    },
    assetIds: [
      "video-motion-graphics-1",
      "video-motion-graphics-2",
      "video-motion-graphics-3",
      "video-motion-graphics-4",
    ],
  },
];

export const TOTAL_VIDEO_COUNT = VIDEO_INDUSTRY_GROUPS.reduce(
  (sum, group) => sum + group.assetIds.length,
  0
);
export const TOTAL_DESIGN_COUNT = DESIGN_CLIENTS.reduce(
  (sum, client) => sum + client.assetIds.length,
  0
);

/**
 * Section 8: Websites Case-Study Collection (5 Website Projects, 24 Screenshots from Google Drive folder 1_aqFp9GmWLrcXfVObZJiqVOwV1m41Id5)
 */
export const WEBSITE_PROJECTS: WebsiteCaseStudy[] = [
  {
    id: "website-1-autoparts",
    slug: "autoparts",
    folderNumber: "01",
    driveFolderId: "13zk7p1OF2DeRxDMeJiIDcoLiyC4LxXcw",
    name: "AutoParts",
    description: {
      en: "Quality Auto Parts Engineered for Performance — Find genuine spare parts for every make and model, featuring vehicle brand search, category filtering, customer account dashboards, and product detail views.",
      ar: "منصة تجارة إلكترونية لقطع غيار السيارات — تتيح البحث عن قطع الغيار الأصلية حسب الماركة والفئة، مع لوحة حسابات العملاء وصفحات عرض تفاصيل المنتجات.",
    },
    categoryChips: {
      en: ["Automotive E-Commerce", "Web Design & Development"],
      ar: ["متجر قطع غيار السيارات", "تصميم وتطوير المواقع الإلكترونية"],
    },
    layoutVariant: "hero-plus-grid",
    assetIds: [
      "website-autoparts-1",
      "website-autoparts-2",
      "website-autoparts-3",
      "website-autoparts-4",
      "website-autoparts-5",
      "website-autoparts-6",
    ],
  },
  {
    id: "website-2-fittrack",
    slug: "fittrack",
    folderNumber: "02",
    driveFolderId: "1Ge-4XcKQzK3BKK6wLzYuXbqhVaaax9ph",
    name: "FitTrack",
    description: {
      en: "FitTrack is a complete gym management solution for tracking members, subscriptions, trainers, attendance, and payments — all in one powerful dashboard.",
      ar: "نظام متكامل لإدارة الصالات الرياضية لمتابعة الأعضاء والاشتراكات والمدربين والحضور والمدفوعات والتقارير داخل لوحة تحكم احترافية واحدة.",
    },
    categoryChips: {
      en: ["Gym Management System", "Web Design & Development"],
      ar: ["نظام إدارة الصالات الرياضية", "تصميم وتطوير المواقع الإلكترونية"],
    },
    layoutVariant: "split-editorial",
    assetIds: [
      "website-fittrack-1",
      "website-fittrack-2",
      "website-fittrack-3",
      "website-fittrack-4",
      "website-fittrack-5",
      "website-fittrack-6",
      "website-fittrack-7",
    ],
  },
  {
    id: "website-3-awfa-smart-services",
    slug: "awfa-smart-services",
    folderNumber: "03",
    driveFolderId: "1Pd9AoBj2MlmaXwLfBz_s40rIxmIv4zXA",
    name: "Awfa Smart E-Services",
    arabicName: "أوفى الذكية للخدمات الإلكترونية",
    description: {
      en: "Your smart partner in establishing and growing your business — integrated solutions in company formation, financial administrative services, and digital marketing under one roof.",
      ar: "شريكك الذكي في تأسيس وتطوير أعمالك — حلول متكاملة في تأسيس الشركات، الخدمات الإدارية المالية، والتسويق الإلكتروني — كل ما تحتاجه تحت سقف واحد.",
    },
    categoryChips: {
      en: ["Corporate & E-Services", "Web Design & Development"],
      ar: ["الخدمات الإلكترونية وتأسيس الأعمال", "تصميم وتطوير المواقع الإلكترونية"],
    },
    layoutVariant: "dual-showcase",
    assetIds: ["website-awfa-1", "website-awfa-2"],
  },
  {
    id: "website-4-yadawy",
    slug: "yadawy",
    folderNumber: "04",
    driveFolderId: "186hhsJgaHky4NXOzzwuHnYr7gNTK83WZ",
    name: "Yadawy",
    arabicName: "يَدَوِيّ",
    description: {
      en: "The Art of Handwoven Rugs — Curated masterpieces woven with tradition, designed for modern living. Showcasing 100% handwoven Egyptian kilims and carpets with collection and price filtering.",
      ar: "فن السجاد والكليم المنسوج يدويًا — قطع فنية أصيلة منسوجة بأيدي حرفيين مصريين بتصميم عصري، مع كتالوج متكامل وتصفية حسب الفئة والسعر.",
    },
    categoryChips: {
      en: ["Home Decor & Artisanal Rugs", "Web Design & Development"],
      ar: ["الديكور المنزلي والكليم اليدوي", "تصميم وتطوير المواقع الإلكترونية"],
    },
    layoutVariant: "asymmetric-mosaic",
    assetIds: [
      "website-yadawy-1",
      "website-yadawy-2",
      "website-yadawy-3",
      "website-yadawy-4",
      "website-yadawy-5",
    ],
  },
  {
    id: "website-5-kiya",
    slug: "kiya",
    folderNumber: "05",
    driveFolderId: "1rg3s59dVws7r1tHdVRlJqFruCIG56k6E",
    name: "Kiya",
    description: {
      en: "Fashion and apparel online store for Kiya showcasing the Solea Collection — featuring interactive color and size selectors, live stock indicators, bundle offers, and verified buyer reviews.",
      ar: "متجر أزياء إلكتروني لعلامة Kiya يعرض مجموعة Solea — يضم خيارات الألوان والمقاسات، ومؤشرات المخزون المباشرة، وعروض الباقات، وتقييمات المشترين الموثقة.",
    },
    categoryChips: {
      en: ["Fashion & Apparel E-Commerce", "Web Design & Development"],
      ar: ["الأزياء والتجارة الإلكترونية", "تصميم وتطوير المواقع الإلكترونية"],
    },
    layoutVariant: "closing-flagship",
    assetIds: [
      "website-kiya-1",
      "website-kiya-2",
      "website-kiya-3",
      "website-kiya-4",
    ],
  },
];

/**
 * Complete Bilingual Dictionary (EN / AR)
 */
export const SITE_COPY = {
  en: {
    meta: {
      siteTitle: "Helal Media Production — Marketing Has No Catalog",
      siteDescription:
        "Full-Service Marketing Agency. We get to know your brand, your audience, and what drives them, then turn that into ideas that get noticed, build trust, and drive action.",
      pages: {
        home: "Helal Media Production | Your Strategic Creative Partner",
        services: "Services — Built Around Your Brand | Helal Media Production",
        work: "Client Work & Portfolio | Helal Media Production",
        designs: "Designs Case Studies — Portfolio | Helal Media Production",
        videos: "Videos Case Studies — Portfolio | Helal Media Production",
        websites: "Websites Case Studies — Portfolio | Helal Media Production",
        contact: "Contact Us — Start a Project | Helal Media Production",
      },
    },
    intro: {
      brand: "Helal Media Production",
      slogan: "التسويق ملوش كتالوج",
      skip: "Skip Intro",
    },
    nav: {
      home: "Home",
      about: "About",
      work: "Work",
      services: "Services",
      contact: "Contact",
      contactUsCta: "Contact Us",
      contactUsAria: "Navigate to Contact Us page",
      soundOn: "Sound On",
      soundOff: "Sound Off",
      soundToggleAria: "Toggle interactive UI sound effects",
      langSwitchLabel: "العربية",
      langSwitchAria: "Switch language to Arabic",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    floatingWhatsapp: {
      tooltip: "Chat with us",
      ariaLabel: "Chat with Helal Media on WhatsApp",
    },
    hero: {
      eyebrow: "Full-Service Marketing Agency",
      headlinePrefix: "Your Strategic Creative ",
      headlineAccent: "Partner",
      headlineSuffix: "",
      scrollLabel: "Explore",
    },
    about: {
      eyebrow: "About Us",
      boldSubheading: "At Helal Media, we don’t just do marketing.",
      paragraph1:
        "We get to know your brand, your audience, and what drives them, then turn that into ideas that get noticed, build trust, and drive action.",
      paragraph2:
        "The result? Brands that don’t just get seen. They get remembered, and they sell",
      ctaPrimary: "Start a Project",
      ctaSecondary: "See Our Projects",
    },
    servicesPreview: {
      smallTitle: "Our Services",
      mainHeading: "Everything we do for your brand",
      description:
        "From the first idea to the final frame, we handle the whole journey.",
      cta: "View all services",
      featuredBadge: "Core Focus",
    },
    workPreview: {
      heading: "Client Work",
      secondaryLabel: "Our Team",
      eyebrow: "Graphic Design",
      description: "Discover how we’ve helped brands stand out and succeed.",
      cta: "View all work",
      openFolderLabel: "Open Collection",
    },
    whyUs: {
      heading: "Why do brands choose to work with us ?",
      toggleHint: "Click to reveal",
    },
    closingCta: {
      headline: "Ready to be the brand everyone remembers?",
      secondaryLine: "Let’s make it happen together.",
      button: "Contact Us",
    },
    servicesPage: {
      eyebrow: "services",
      mainHeadline: "Built around your brand, not a template.",
      ctaHeadline: "Let’s build it together.",
      ctaSubline: "Share your project with Helal Media and let’s start.",
      ctaButton: "Start a project",
    },
    workHub: {
      heading: "Work by Our Team",
      secondaryLabel: "Our Team",
      categoryBadge: "",
      supportingCopy:
        "Explore the work our team has delivered across different industries.",
      backToWork: "Back to Work",
    },
    designsPage: {
      eyebrow: "Case study",
      headline: "Designs",
      supportingSentence: "Social and brand creative made for every industry.",
      overviewLabel: "Overview",
      overviewCopy:
        "Designs by our team for social media and brand identity across industries — made to make your brand stand out and stay remembered.",
      inThisCollection: "In this collection",
      expandImageAria: "View full artwork in lightbox",
      missingMediaPlaceholder: "Campaign Artwork — Awaiting Google Drive Access",
      lightboxClose: "Close preview",
      lightboxPrev: "Previous image",
      lightboxNext: "Next image",
    },
    videosPage: {
      eyebrow: "Case study",
      headline: "Videos",
      supportingCopy: "Reels and brand films that tell each client’s story.",
      overviewLabel: "Overview",
      overviewCopy:
        "Brand videos across industries — from travel and healthcare to cafés and handmade crafts, each one built to tell a story and hold attention.",
      inThisCollection: "In this collection",
      playVideo: "Play video",
      pauseVideo: "Pause video",
      muteVideo: "Mute audio",
      unmuteVideo: "Unmute audio",
      fullscreenVideo: "Fullscreen",
      resetVideo: "Show thumbnail",
      unavailableVideo: "Video stream unavailable",
    },
    websitesPage: {
      eyebrow: "Case Study",
      headline: "Websites",
      supportingCopy: "Live websites, built around each client’s needs.",
      tag: "Web Design & Development",
      overviewLabel: "Overview",
      overviewCopy:
        "A selection of websites our team designed and built, each one shaped around its brand’s goals, across different industries.",
      inThisCollection: "In This Collection",
      emptyStateTitle: "Client Website Showcases — Awaiting Approved Assets",
      emptyStateBody:
        "Our Web Design & Development case studies are currently undergoing client asset verification and screenshot preparation. Contact us directly to request a live walkthrough of our latest web builds.",
      emptyStateCta: "Request a Live Walkthrough",
      visitSite: "Visit Site",
    },
    contactPage: {
      /**
       * Exact user-supplied phrase preserved per Section 9:
       * "Marketing has no catalog. We’ll write your brand’s"
       * Highlight the word "catalog" in the global accent color.
       * Do not silently invent an official ending.
       */
      heroPrefix: "Marketing has no ",
      heroAccent: "catalog",
      heroSuffix: ". We’ll write your brand’s",
      supportingCopy:
        "Tell us where your brand is and where you want it to go, and Helal Media will map out the way",
      infoLabels: {
        email: "Email",
        phone: "Contact",
        followUs: "Follow us",
        availability: "Availability",
      },
      form: {
        nameLabel: "Your name",
        namePlaceholder: "Your name",
        emailLabel: "Email address",
        emailPlaceholder: "you@company.com",
        serviceLabel: "Service of interest",
        servicePlaceholder: "Select a service (optional)",
        projectLabel: "Tell us about your project",
        projectPlaceholder:
          "Tell us about your brand, goals, timeline, and what you want to achieve...",
        submitButton: "Send Message",
        submittingButton: "Sending...",
        /**
         * Exact required success message ONLY after genuine server-acknowledged delivery:
         */
        successMessage: "Got it! Helal Media will be in touch soon",
        sendAnother: "Send another inquiry",
        validation: {
          nameRequired: "Please enter your name.",
          emailRequired: "Please enter a valid email address.",
          projectRequired: "Please tell us about your project.",
        },
        errors: {
          unconfigured:
            "Direct inquiry delivery is awaiting mail server configuration (SMTP/CRM credentials). Your message was validated but could not be dispatched automatically. Please email us directly at helal.media0@gmail.com or call +201055515576.",
          network:
            "We couldn’t reach the server right now. Your message is still here — please try again or contact us via email/phone.",
          rateLimited:
            "Too many requests submitted recently. Please wait a moment before trying again.",
        },
      },
    },
    footer: {
      tagline: "التسويق ملوش كتالوج",
      navigateHeading: "NAVIGATE",
      getInTouchHeading: "GET IN TOUCH",
      followUs: "Follow us",
      openByAppointment: "",
      copyright: "2026 Helal Media. All rights reserved",
      signature: "Strategy · Creativity · Production",
    },
    notFound: {
      code: "404",
      title: "Page Not Found",
      description:
        "The page you are looking for doesn’t exist or has been moved.",
      backHome: "Back to Home",
    },
  },
  ar: {
    meta: {
      siteTitle: "Helal Media Production — التسويق ملوش كتالوج",
      siteDescription:
        "وكالة تسويق متكاملة الخدمات. نتعرف على علامتك التجارية وجمهورك وما يحفّزه، ثم نحوّل هذا الفهم إلى أفكار تلفت الانتباه، وتبني الثقة، وتدفع الجمهور إلى التفاعل واتخاذ القرار.",
      pages: {
        home: "Helal Media Production | شريكك الاستراتيجي للإبداع",
        services: "خدماتنا — مصممة حول علامتك التجارية | Helal Media Production",
        work: "أعمال عملائنا | Helal Media Production",
        designs: "دراسة حالة: التصميمات | Helal Media Production",
        videos: "دراسة حالة: الفيديوهات | Helal Media Production",
        websites: "دراسة حالة: المواقع الإلكترونية | Helal Media Production",
        contact: "تواصل معنا — ابدأ مشروعك | Helal Media Production",
      },
    },
    intro: {
      brand: "Helal Media Production",
      slogan: "التسويق ملوش كتالوج",
      skip: "تخطي المقدمة",
    },
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      work: "أعمالنا",
      services: "خدماتنا",
      contact: "تواصل معنا",
      contactUsCta: "تواصل معنا",
      contactUsAria: "الانتقال إلى صفحة تواصل معنا",
      soundOn: "الصوت مفعل",
      soundOff: "الصوت مكتوم",
      soundToggleAria: "تشغيل أو كتم المؤثرات الصوتية التفاعلية",
      langSwitchLabel: "EN",
      langSwitchAria: "التبديل إلى اللغة الإنجليزية",
      openMenu: "فتح قائمة التصفح",
      closeMenu: "إغلاق قائمة التصفح",
    },
    floatingWhatsapp: {
      tooltip: "تواصل معنا",
      ariaLabel: "تواصل مع هلال ميديا عبر واتساب",
    },
    hero: {
      eyebrow: "وكالة تسويق متكاملة الخدمات",
      headlinePrefix: "شريكك الاستراتيجي ",
      headlineAccent: "للإبداع",
      headlineSuffix: "",
      scrollLabel: "استكشف",
    },
    about: {
      eyebrow: "من نحن",
      boldSubheading: "في هلال ميديا، نحن لا نكتفي بالتسويق.",
      paragraph1:
        "نتعرف على علامتك التجارية وجمهورك وما يحفّزه، ثم نحوّل هذا الفهم إلى أفكار تلفت الانتباه، وتبني الثقة، وتدفع الجمهور إلى التفاعل واتخاذ القرار.",
      paragraph2:
        "والنتيجة؟ علامات تجارية لا يكتفي الناس برؤيتها، بل يتذكرونها ويتفاعلون معها ويشترون منها.",
      ctaPrimary: "ابدأ مشروعك",
      ctaSecondary: "شاهد أعمالنا",
    },
    servicesPreview: {
      smallTitle: "خدماتنا",
      mainHeading: "كل ما تحتاجه علامتك التجارية",
      description: "من الفكرة الأولى إلى المشهد الأخير، نتولى الرحلة كاملة.",
      cta: "عرض جميع الخدمات",
      featuredBadge: "الخدمة المحورية",
    },
    workPreview: {
      heading: "أعمال عملائنا",
      secondaryLabel: "فريقنا",
      eyebrow: "التصميم الجرافيكي",
      description: "اكتشف كيف ساعدنا العلامات التجارية على التميز والنجاح.",
      cta: "عرض جميع الأعمال",
      openFolderLabel: "استعراض المجموعة",
    },
    whyUs: {
      heading: "لماذا تختار العلامات التجارية العمل معنا؟",
      toggleHint: "اضغط للتفاصيل",
    },
    closingCta: {
      headline: "مستعد تخلي علامتك التجارية علامة لا تُنسى؟",
      secondaryLine: "خلّينا نحقق ده مع بعض.",
      button: "تواصل معنا",
    },
    servicesPage: {
      eyebrow: "خدماتنا",
      mainHeadline: "مصممة حول علامتك التجارية، وليست قالبًا جاهزًا.",
      ctaHeadline: "خلّينا نبنيها سوا.",
      ctaSubline: "شاركنا تفاصيل مشروعك مع هلال ميديا ولنبدأ.",
      ctaButton: "ابدأ مشروعك",
    },
    workHub: {
      heading: "أعمال فريقنا",
      secondaryLabel: "فريقنا",
      categoryBadge: "",
      supportingCopy:
        "استكشف الأعمال الإبداعية التي قدمها فريقنا عبر مختلف القطاعات والمجالات.",
      backToWork: "العودة إلى أعمالنا",
    },
    designsPage: {
      eyebrow: "دراسة حالة",
      headline: "التصميمات",
      supportingSentence:
        "محتوى بصري للسوشيال ميديا وهوية العلامات التجارية في مختلف المجالات.",
      overviewLabel: "نظرة عامة",
      overviewCopy:
        "تصميمات أبدعها فريقنا للسوشيال ميديا والهويات التجارية في مجالات متنوعة، لتبرز علامتك وتبقى في الذاكرة.",
      inThisCollection: "ضمن هذه المجموعة",
      expandImageAria: "عرض التصميم بالحجم الكامل",
      missingMediaPlaceholder: "تصميم الحملة — بانتظار تفعيل صلاحية المصدر",
      lightboxClose: "إغلاق العرض",
      lightboxPrev: "التصميم السابق",
      lightboxNext: "التصميم التالي",
    },
    videosPage: {
      eyebrow: "دراسة حالة",
      headline: "الفيديوهات",
      supportingCopy: "ريلز وأفلام للعلامات التجارية تحكي قصة كل عميل.",
      overviewLabel: "نظرة عامة",
      overviewCopy:
        "فيديوهات للعلامات التجارية في قطاعات مختلفة، من الرعاية الصحية والشحن إلى الرياضة والديكور وإنتاج المحتوى بالذكاء الاصطناعي؛ يروي كل فيديو قصة ويجذب الانتباه.",
      inThisCollection: "ضمن هذه المجموعة",
      playVideo: "تشغيل الفيديو",
      pauseVideo: "إيقاف مؤقت",
      muteVideo: "كتم الصوت",
      unmuteVideo: "تشغيل الصوت",
      fullscreenVideo: "ملء الشاشة",
      resetVideo: "عرض الصورة المصغرة",
      unavailableVideo: "ملف الفيديو غير متاح حاليًا",
    },
    websitesPage: {
      eyebrow: "دراسة حالة",
      headline: "المواقع الإلكترونية",
      supportingCopy: "مواقع حقيقية صُممت وفقًا لاحتياجات كل عميل.",
      tag: "تصميم وتطوير المواقع الإلكترونية",
      overviewLabel: "نظرة عامة",
      overviewCopy:
        "مجموعة من المواقع التي صممها وطوّرها فريقنا لتلائم أهداف كل علامة تجارية عبر مجالات مختلفة.",
      inThisCollection: "ضمن هذه المجموعة",
      emptyStateTitle: "نماذج المواقع الإلكترونية — بانتظار اعتماد ملفات العرض",
      emptyStateBody:
        "يجري حاليًا تجهيز واعتماد لقطات الشاشة والروابط الحية الخاصة بمشاريع المواقع الإلكترونية لعملائنا. يمكنك التواصل معنا مباشرة لطلب عرض حي ومباشر لأحدث أعمالنا في تطوير المواقع.",
      emptyStateCta: "اطلب عرضًا مباشرًا لأعمالنا",
      visitSite: "زيارة الموقع",
    },
    contactPage: {
      heroPrefix: "التسويق ملوش ",
      heroAccent: "كتالوج",
      heroSuffix: ". سنكتب لعلامتك التجارية",
      supportingCopy:
        "احكيلنا علامتك التجارية وصلت لفين، ونفسك توصل بيها لفين، وهلال ميديا هتساعدك ترسم الطريق.",
      infoLabels: {
        email: "البريد الإلكتروني",
        phone: "أرقام التواصل",
        followUs: "تابعنا",
        availability: "مواعيد العمل",
      },
      form: {
        nameLabel: "اسمك",
        namePlaceholder: "اسمك الكريم",
        emailLabel: "البريد الإلكتروني",
        emailPlaceholder: "you@company.com",
        serviceLabel: "الخدمة المهتم بها",
        servicePlaceholder: "اختر خدمة (اختياري)",
        projectLabel: "احكيلنا عن مشروعك",
        projectPlaceholder:
          "شاركنا تفاصيل علامتك التجارية، أهدافك، والجدول الزمني المقترح...",
        submitButton: "إرسال الرسالة",
        submittingButton: "جاري الإرسال...",
        successMessage: "وصلتنا رسالتك! هلال ميديا هتتواصل معاك قريبًا.",
        sendAnother: "إرسال رسالة أخرى",
        validation: {
          nameRequired: "يرجى إدخال اسمك.",
          emailRequired: "يرجى إدخال بريد إلكتروني صحيح.",
          projectRequired: "يرجى كتابة نبذة عن مشروعك.",
        },
        errors: {
          unconfigured:
            "خدمة الإرسال المباشر عبر الخادم بانتظار ضبط إعدادات البريد (SMTP/CRM). تم التحقق من بيانات رسالتك، ولكن للإرسال الفوري يرجى مراسلتنا مباشرة على helal.media0@gmail.com أو الاتصال على +201055515576.",
          network:
            "تعذر الاتصال بالخادم حاليًا. بيانات رسالتك محفوظة — يرجى المحاولة مرة أخرى أو التواصل معنا مباشرة عبر الهاتف أو البريد الإلكتروني.",
          rateLimited:
            "تم إرسال عدة طلبات خلال وقت قصير. يرجى الانتظار قليلًا ثم المحاولة مجددًا.",
        },
      },
    },
    footer: {
      tagline: "التسويق ملوش كتالوج",
      navigateHeading: "تصفح الموقع",
      getInTouchHeading: "تواصل معنا",
      followUs: "تابعنا",
      openByAppointment: "",
      copyright: "2026 هلال ميديا. جميع الحقوق محفوظة.",
      signature: "استراتيجية · إبداع · إنتاج",
    },
    notFound: {
      code: "404",
      title: "الصفحة غير موجودة",
      description: "الصفحة التي تبحث عنها غير متوفرة أو تم نقلها.",
      backHome: "العودة إلى الرئيسية",
    },
  },
} as const;

export function getCopy(lang: Locale) {
  return SITE_COPY[lang] ?? SITE_COPY.en;
}

