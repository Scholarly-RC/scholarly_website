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
      "Scholarly Impact Consulting Co. delivers data-driven, innovative solutions and strategic expert guidance that drive organisational growth.",
    descriptions: [],
    addressTitle: "Address",
    address: ["Alim Street, Kidapawan City"],
    contactTitle: "Contact Info",
    email: "support@scholarlyconsulting.co",
    phone: "+63 938 342 9447",
  },
  contactSection: {
    id: "contact",
    title: "Contact Us",
    description:
      "Get in touch to learn how our tailored, data-driven solutions can help your business grow, improve efficiency, and solve complex challenges.",
    ctaLabel: "Send Us a Message",
  },
  seo: {
    defaultTitle: "Scholarly Impact Consulting Co.",
    defaultDescription:
      "Data-driven consulting and expert guidance for sustainable organisational growth.",
    ogImage: "/images/og-default.jpg",
  },
};
