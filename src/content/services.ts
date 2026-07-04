import type { Seo } from "@/content/types";

export const servicesPage: {
  seo: Seo;
  hero: { title: string; description: string; image?: string };
  intro: { title: string; description: string };
  services: { slug: string; title: string; summary: string; body: string[] }[];
  categories?: {
    name: string;
    color: string;
    icon: string;
    items: { name: string; gallery: string[] }[];
  }[];
} = {
  seo: {
    title: "Scholarly Impact Consulting Co. | Comprehensive Consulting Services",
    description:
      "Explore our wide range of consulting services at Scholarly Impact Consulting Co., including Business and Management Consulting, Research Administration, Professional Development, Accounting and Auditing, and IT Services. Tailored solutions for your business needs.",
  },
  hero: {
    title: "Comprehensive consulting services for organizations that need results, not noise.",
    description:
      "Our services are designed to help clients plan better, execute more effectively, and respond to complexity with stronger systems and clearer priorities.",
  },
  intro: {
    title: "What We Offer",
    description:
      "We tailor each engagement to the client's context, but most of our work falls into a few consistent categories.",
  },
  services: [
    {
      slug: "organizational-strategy",
      title: "Organizational Strategy",
      summary: "Support for planning, prioritization, and decision-making at the leadership level.",
      body: [
        "We help leadership teams clarify goals, identify constraints, and define workable strategic priorities.",
        "This work often includes planning workshops, initiative reviews, decision framing, and roadmap development.",
      ],
    },
    {
      slug: "research-and-evaluation",
      title: "Research and Evaluation",
      summary: "Structured analysis for programs, initiatives, and institutional questions.",
      body: [
        "We design and carry out research processes that strengthen decision-making and program design.",
        "This may include desk research, stakeholder input, synthesis, and assessment of current-state performance.",
      ],
    },
    {
      slug: "operations-and-process",
      title: "Operations and Process Improvement",
      summary: "Practical process support for teams that need better coordination and execution.",
      body: [
        "We help teams understand where work slows down, where decisions are unclear, and where handoffs are weak.",
        "The result is a more deliberate operating rhythm and more sustainable delivery process.",
      ],
    },
    {
      slug: "learning-and-capacity-building",
      title: "Learning and Capacity Building",
      summary: "Programs and support that help teams build stronger internal capability.",
      body: [
        "We design sessions, tools, and support materials that improve alignment, skills, and confidence across teams.",
      ],
    },
  ],
  categories: [
    {
      name: "Business and Management Consulting",
      color: "#154734",
      icon: "tune",
      items: [
        { name: "Strategic planning and organizational review", gallery: [] },
        { name: "Performance and operations assessment", gallery: [] },
        { name: "Leadership advisory and decision support", gallery: [] },
      ],
    },
    {
      name: "Research Administration and Development",
      color: "#7c5c2f",
      icon: "lab_profile",
      items: [
        { name: "Research planning and coordination", gallery: [] },
        { name: "Program design and evaluation support", gallery: [] },
        { name: "Proposal and documentation development", gallery: [] },
      ],
    },
    {
      name: "Professional Development",
      color: "#375a7f",
      icon: "school",
      items: [
        { name: "Training design and facilitation", gallery: [] },
        { name: "Team capability development", gallery: [] },
        { name: "Advisory support for managers and leads", gallery: [] },
      ],
    },
    {
      name: "Accounting and Audit Support",
      color: "#5f3b63",
      icon: "account_balance",
      items: [
        { name: "Documentation and compliance support", gallery: [] },
        { name: "Process review for financial controls", gallery: [] },
        { name: "Operational readiness for audit activities", gallery: [] },
      ],
    },
    {
      name: "Information and Technology Services",
      color: "#0f766e",
      icon: "computer",
      items: [
        { name: "Workflow and system requirements support", gallery: [] },
        { name: "Technology process documentation", gallery: [] },
        { name: "Implementation coordination for internal tools", gallery: [] },
      ],
    },
  ],
};
