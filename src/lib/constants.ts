export const SITE = {
  name: "Xylont",
  legalName: "Xylont Ltd.",
  tagline: "AI-powered explainable observability",
  description:
    "Xylont builds professional, AI-powered observability systems that explain what a complex system is doing and why, with every claim tied to its evidence. The first product, now at MVP stage, is a visual environment for understanding and changing codebases.",
  url: "https://www.xylont.com",
  location: "Cambridge, United Kingdom",
  email: "info@xylont.com",
  github: "https://github.com/Xylont",
} as const;

export const NAV_LINKS = {
  marketing: [
    { label: "Products", href: "/products" },
    { label: "How it works", href: "/platform" },
    { label: "Blog", href: "/blog" },
    { label: "Partners", href: "/partners" },
    { label: "About", href: "/about" },
  ],
  footer: [
    {
      heading: "Products",
      links: [
        { label: "Visual engineering environment (first product)", href: "/products#visual-engineering" },
        { label: "Agent observability", href: "/products#agent-observability" },
        { label: "Open research tools", href: "/products#open-research" },
        { label: "How it works", href: "/platform" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Partners", href: "/partners" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      heading: "Get involved",
      links: [
        { label: "Join the waitlist", href: "/waitlist" },
        { label: "Become a design partner", href: "/partners#design-partners" },
        { label: "GitHub", href: "https://github.com/Xylont" },
      ],
    },
  ],
} as const;

export const WAITLIST_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
  INVITED: "invited",
} as const;
