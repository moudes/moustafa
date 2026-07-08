export type BrandItem = {
  name: string;
  shortName?: string;
  logoSrc?: string;
  href?: string;
};

export const profile = {
  initials: "ME",
  name: "Mustafa ElDessoky",
  role: "E-commerce Growth & Performance Marketing Professional",
  eyebrow: "Digital Portfolio",
  headline: "I build growth systems for DTC brands — across ads, Shopify, CRO, reporting, and execution.",
  summary:
    "E-commerce growth and performance marketing professional with 8+ years of experience helping fashion, DTC, healthcare, SaaS, and service brands improve paid media, conversion, reporting, and online revenue.",
  heroImage:
    "https://lh3.googleusercontent.com/aida/AP1WRLuPjuLonejpvMmzUm4fF1eIugm78UBCBW9DI8bXlNU2FvN56PmSn4a-UpX4-fbcVAgD5EyXySeqS-ZehxOymwBi0Q4MVS-l-8lcv0uFdBMFclPL9Vf8PMtIu42Onn_jna7tZDLGb3IacrjKTUjxSciB9_f8ZEFBIZRJtHVRce-sOIazYZgUfihvNvrKRxbaQhbJG3_MW2VSEvGTkfQietUXvgWsiDKpBi7mq-xwbYquXdiBVJpGewFtqKE",
  cvUrl: "/Mustafa-ElDessoky-CV.pdf",
  primaryCta: { label: "View experience", href: "#experience" },
  secondaryCta: { label: "Contact me", href: "#contact" },
  footerText: "Building growth-focused digital experiences, ecommerce systems, and performance marketing engines.",
};

export const heroStats = [
  { label: "Experience", value: "8+ yrs" },
  { label: "Core markets", value: "MENA + GCC" },
  { label: "Focus", value: "DTC Fashion" },
];

export const positioningTags = ["Shopify", "Performance Marketing", "CRO", "GA4 / BigQuery", "Retention", "Creative Testing"];

export const brands: BrandItem[] = [
  // Add logoSrc when you have a real logo, for example: logoSrc: "/logos/iys.svg".
  // Add href to make a brand clickable.
  { name: "In Your Shoe", shortName: "IYS", href: "#" },
  { name: "Mlameh", shortName: "MLAMEH" },
  { name: "ST Jeans", shortName: "STJEANS" },
  { name: "Edura", shortName: "EDURA" },
  { name: "Teluxy", shortName: "TELUXY" },
  { name: "Enkendle", shortName: "ENKENDLE" },
];

export const strengths = [
  {
    icon: "trending_up",
    title: "Profitable Performance Growth",
    eyebrow: "Acquisition",
    description:
      "Planning, managing, and optimizing paid media across Meta, TikTok, Google, and Snap with a focus on MER, CPA, creative testing, and profitable scale.",
  },
  {
    icon: "storefront",
    title: "Shopify & DTC Execution",
    eyebrow: "Ecommerce",
    description:
      "Improving product pages, collections, landing pages, merchandising, campaign launches, and customer journeys for ecommerce and fashion brands.",
  },
  {
    icon: "query_stats",
    title: "Reporting & Decision Systems",
    eyebrow: "Analytics",
    description:
      "Building clearer performance views across Shopify, GA4, ad platforms, and customer data so teams can move faster with better decisions.",
  },
  {
    icon: "psychology",
    title: "CRO & Customer Thinking",
    eyebrow: "Conversion",
    description:
      "Turning customer friction, behavior, and qualitative insights into practical website improvements, experiments, and retention opportunities.",
  },
];

export const experiences = [
  {
    title: "E-commerce & Growth Manager",
    company: "In Your Shoe",
    period: "2025–Present",
    description:
      "Leading ecommerce growth across Shopify, performance marketing, CRO, reporting, retention campaigns, website optimization, and international expansion initiatives.",
    tags: ["Shopify", "DTC", "Fashion", "Growth"],
  },
  {
    title: "Head of E-commerce & Performance Marketing",
    company: "Mlameh",
    period: "2021–2024",
    description:
      "Built and managed ecommerce and performance marketing systems, improved online revenue, delivery performance, social commerce, and paid media execution.",
    tags: ["Performance Marketing", "Ecommerce", "Retail", "Operations"],
  },
  {
    title: "Performance Marketing & Growth Consultant",
    company: "Selected Projects",
    period: "2018–Present",
    description:
      "Supported brands across fashion, healthcare, SaaS, education, and services with paid media audits, funnel improvements, growth plans, and reporting systems.",
    tags: ["Meta Ads", "Google Ads", "CRO", "Analytics"],
  },
];

export const links = [
  { label: "LinkedIn", href: "#" },
  { label: "Case Studies", href: "#" },
  { label: "Email", href: "mailto:hello@example.com" },
];
