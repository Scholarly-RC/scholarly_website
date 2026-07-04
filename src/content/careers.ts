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
    title: "Join a team that values clarity, rigor, and practical problem-solving.",
    description:
      "We are interested in people who think carefully, communicate clearly, and can help move meaningful work forward across research, strategy, and operations.",
  },
  perks: [
    {
      title: "Flexible Work",
      description: "We support focused, accountable work with room for healthy flexibility.",
      icon: "workspace_premium",
    },
    {
      title: "Meaningful Projects",
      description: "Our work is designed to solve real operational and strategic problems.",
      icon: "work_history",
    },
    {
      title: "Professional Growth",
      description:
        "Team members are encouraged to deepen their craft and expand their responsibilities over time.",
      icon: "trending_up",
    },
  ],
  openings: [
    {
      title: "Consulting Associate",
      summary:
        "Support research, documentation, coordination, and project delivery across client engagements.",
    },
    {
      title: "Research and Strategy Analyst",
      summary:
        "Help structure analysis, synthesize findings, and support planning work for organizational clients.",
    },
  ],
  perksSection: {
    title: "Perks and Benefits",
  },
  openingsSection: {
    title: "Current Openings",
    description:
      "We welcome applicants who are comfortable with structured work, strong writing, and collaborative problem-solving.",
    items: [
      {
        title: "Consulting Associate",
        postedRelative: "Recently posted",
        qualifications: [
          "Strong written communication and attention to detail",
          "Comfort working across research, operations, and project coordination tasks",
          "Ability to synthesize information into clear recommendations",
        ],
        instruction:
          "Send your resume and a short note describing your interest through the contact form.",
      },
      {
        title: "Research and Strategy Analyst",
        postedRelative: "Recently posted",
        qualifications: [
          "Experience with research, analysis, or advisory work",
          "Ability to structure ambiguous problems and communicate findings clearly",
          "Comfort supporting planning and evaluation work with multiple stakeholders",
        ],
        instruction:
          "Use the contact form to request application instructions and include your current resume.",
      },
    ],
  },
};
