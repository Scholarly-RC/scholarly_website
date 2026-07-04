import type { Seo } from "@/content/types";

export const homePage: {
  seo: Seo;
  hero: {
    title: string;
    description: string;
    image?: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  features: {
    title: string;
    description?: string;
    items: { title: string; description: string; icon?: string }[];
  };
  testimonials: { quote: string; name: string; role: string; image?: string }[];
} = {
  seo: {
    title: "Scholarly Impact Consulting Co. | Innovative, Data-Driven Solutions",
    description:
      "Scholarly Impact Consulting Co. is a team of consultants dedicated to providing innovative, data-driven solutions to complex problems. We help businesses of all sizes achieve their goals.",
    keywords: ["consulting", "strategy", "research", "operations", "organizational development"],
  },
  hero: {
    title: "Innovative, data-driven support for organizations that need clarity and momentum.",
    description:
      "Scholarly Impact Consulting Co. partners with teams that are navigating change, growth, and complexity. We combine structured analysis with practical execution support so decisions turn into measurable progress.",
    primaryCta: { label: "See Our Services", href: "/services" },
    secondaryCta: { label: "Contact Us", href: "#contact" },
  },
  features: {
    title: "How We Create Value",
    description:
      "Our work is built around practical outcomes: sharper strategy, stronger delivery, and better organizational alignment.",
    items: [
      {
        title: "Strategic Planning",
        description:
          "We help leadership teams translate broad priorities into actionable plans, operating decisions, and clear measures of success.",
        icon: "insights",
      },
      {
        title: "Research and Analysis",
        description:
          "We bring structure to information gathering, program review, and evidence-based decision-making for complex initiatives.",
        icon: "search",
      },
      {
        title: "Operational Support",
        description:
          "We work with teams to improve coordination, streamline processes, and support implementation without losing strategic focus.",
        icon: "hub",
      },
      {
        title: "Capacity Building",
        description:
          "We design learning, advisory, and professional development support that helps teams operate with more consistency and confidence.",
        icon: "school",
      },
      {
        title: "Stakeholder Communication",
        description:
          "We help organizations frame complex work clearly for internal teams, partners, and decision-makers.",
        icon: "forum",
      },
      {
        title: "Project Delivery Discipline",
        description:
          "We support planning and execution rhythms that keep important initiatives moving without unnecessary complexity.",
        icon: "task_alt",
      },
    ],
  },
  testimonials: [
    {
      quote:
        "Scholarly helped us bring order to a project that had grown too broad. Their approach was structured, practical, and immediately useful.",
      name: "Program Director",
      role: "Higher Education Organization",
    },
    {
      quote:
        "What stood out was their ability to turn analysis into action. We left with clearer priorities and a workable path forward.",
      name: "Operations Lead",
      role: "Mission-Driven Institution",
    },
    {
      quote:
        "They were thoughtful, rigorous, and easy to work with. The recommendations were grounded in reality, not theory.",
      name: "Executive Sponsor",
      role: "Consulting Client",
    },
  ],
};
