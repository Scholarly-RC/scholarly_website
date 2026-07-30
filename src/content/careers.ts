import type { Seo } from "@/content/types";

export const careersPage: {
  seo: Seo;
  hero: { title: string; description: string; image?: string };
  perks: { title: string; description: string; icon?: string }[];
  openings: { title: string; location?: string; summary: string; applyUrl?: string }[];
  perksSection?: { title: string };
  openingsSection?: {
    title: string;
    description: string;
    items: {
      title: string;
      postedRelative: string;
      qualifications: string[];
      instruction: string;
    }[];
  };
} = {
  seo: {
    title: "Scholarly Impact Consulting Co. | Careers - Join Our Team",
    description:
      "Join Scholarly Impact Consulting Co. and be part of a team dedicated to providing innovative, data-driven solutions. Explore career opportunities and grow with us.",
  },
  hero: {
    title: "Join the Scholarly team.",
    description:
      "We are passionate about solving complex challenges with data-driven innovation. Our collaborative and dynamic environment helps talented people thrive, grow, and make an impact.",
  },
  perks: [
    {
      title: "Competitive Compensation",
      description:
        "We value your skills and expertise and offer a salary that reflects your contributions.",
      icon: "workspace_premium",
    },
    {
      title: "Professional Growth",
      description:
        "Access mentorship, training programmes, and opportunities for career advancement.",
      icon: "work_history",
    },
    {
      title: "Flexible Work Arrangements",
      description: "We support work-life balance with hybrid and remote work options.",
      icon: "trending_up",
    },
  ],
  openings: [],
  perksSection: {
    title: "Perks and Benefits",
  },
  openingsSection: {
    title: "Opportunities",
    description: "Visit this page for current job opportunities at Scholarly.",
    items: [],
  },
};
