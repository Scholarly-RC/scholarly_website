import type { Seo } from "@/content/types";

export const aboutPage: {
  seo: Seo;
  hero: { title: string; description: string; images?: string[] };
  founder: { name: string; role: string; bio: string[]; bioHtml?: string; image?: string };
  team: {
    title: string;
    description?: string;
    foundersSectionTitle?: string;
    membersSectionTitle?: string;
    members: { name: string; role: string; image?: string; bioHtml?: string }[];
  };
  faq: { title: string; items: { question: string; answer: string }[] };
} = {
  seo: {
    title: "Scholarly Impact Consulting Co. | About Us - Empower, Innovate, Excel",
    description:
      "At Scholarly Impact Consulting Co., we empower organizations to innovate and excel. As a trusted partner, we deliver data-driven solutions and expert guidance to drive organizational growth.",
  },
  hero: {
    title: "A consulting partner built for thoughtful, high-stakes work.",
    description:
      "Scholarly Impact Consulting Co. exists to help organizations navigate complexity with discipline, clarity, and measurable progress. We bring together analysis, planning, and implementation support to help clients make strong decisions and follow through well.",
    images: ["/images/about/hero-1.webp", "/images/about/hero-2.webp"],
  },
  founder: {
    name: "Founder Profile",
    role: "Founder and Lead Consultant",
    bio: [
      "Scholarly was founded to bridge the gap between strategic advice and practical delivery. Too often, organizations receive recommendations that are polished but difficult to implement. Our approach is different: we focus on decisions, systems, and next steps that teams can actually use.",
      "We believe good consulting should reduce noise, improve judgment, and create momentum. That means listening carefully, understanding context, and offering guidance that is both rigorous and realistic.",
    ],
    bioHtml:
      "<p>Scholarly was founded to bridge the gap between strategic advice and practical delivery.</p><p>We focus on work that helps organizations think clearly, act decisively, and execute with confidence.</p>",
  },
  team: {
    title: "Our Team",
    description:
      "Our team brings together complementary strengths in research, operations, planning, communication, and project execution.",
    foundersSectionTitle: "Leadership",
    membersSectionTitle: "Core Team",
    members: [
      { name: "Research Lead", role: "Research and Insights" },
      { name: "Operations Advisor", role: "Process and Delivery" },
      { name: "Strategy Associate", role: "Planning and Coordination" },
      { name: "Communications Specialist", role: "Content and Stakeholder Support" },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What kinds of organizations do you work with?",
        answer:
          "We work with institutions, leadership teams, and mission-driven organizations that need structured support for planning, research, operations, and execution.",
      },
      {
        question: "Do you work on one-time projects or ongoing advisory engagements?",
        answer:
          "Both. Some clients engage us for a clearly defined project, while others need steady advisory support over a longer period.",
      },
      {
        question: "How do you approach a new engagement?",
        answer:
          "We begin by clarifying the decision, challenge, or outcome that matters most. From there, we define scope, gather relevant information, and structure the work around practical deliverables.",
      },
      {
        question: "Can you support implementation as well as planning?",
        answer:
          "Yes. We aim to support not just strategy development but also the coordination and follow-through needed to make that strategy useful.",
      },
    ],
  },
};
