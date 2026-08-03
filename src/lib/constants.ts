export const SITE = {
  name: "Xylont",
  tagline: "Explainable AI & Multi-Agent Observability",
  description:
    "Xylont is a category-defining Explainable AI (XAI) and Multi-Agent Observability Platform, based in Cambridge, UK.",
  url: "https://xylont.com",
  location: "Cambridge, United Kingdom",
} as const;

export const NAV_LINKS = {
  marketing: [
    { label: "Platform", href: "/platform" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export const WAITLIST_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
  INVITED: "invited",
} as const;
