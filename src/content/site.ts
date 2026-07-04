import type { LinkItem } from "@/content/types";

export const site = {
  name: "Scholarly Impact Consulting Co.",
  url: "https://scholarlyconsulting.co",
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Careers", href: "/careers" },
    { label: "Resources", href: "/resources" },
    { label: "Engagements", href: "/engagements" },
    { label: "About", href: "/about" },
  ] satisfies LinkItem[],
  footer: {
    description:
      "Scholarly Impact Consulting Co. helps organizations make better decisions through disciplined analysis, practical strategy, and implementation support.",
    descriptions: [],
    addressTitle: "Address",
    address: ["Metro Manila, Philippines"],
    contactTitle: "Contact Info",
    email: "hello@scholarlyconsulting.co",
    phone: "+63 000 000 0000",
  },
  contactSection: {
    id: "contact",
    title: "Contact Us",
    description:
      "Tell us about your organization, your current challenge, and the kind of support you need. We will follow up with a practical next step.",
    ctaLabel: "Send Us a Message",
  },
  seo: {
    defaultTitle: "Scholarly Impact Consulting Co.",
    defaultDescription:
      "Innovative, data-driven consulting for research, strategy, operations, and organizational growth.",
    ogImage: "/images/og-default.jpg",
  },
};
