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
      "Scholarly Impact Consulting Co. provides expert, data-driven consulting services that solve complex challenges and support sustainable business success.",
    keywords: ["consulting", "strategy", "research", "operations", "organizational development"],
  },
  hero: {
    title: "Empowering businesses with data-driven solutions.",
    description:
      "We provide expert consulting services designed to solve complex challenges with precision and insight. Our tailored, data-driven strategies help businesses of all sizes optimise operations, drive innovation, and achieve sustainable success.",
    primaryCta: { label: "See Our Services", href: "/services" },
    secondaryCta: { label: "Contact Us", href: "#contact" },
  },
  features: {
    title: "Tailored solutions for lasting impact.",
    description:
      "At Scholarly, we combine expertise, innovation, and data-driven strategies to deliver solutions that drive measurable results. Partner with us to turn challenges into opportunities.",
    items: [
      {
        title: "Strategic Business Consulting",
        description:
          "Gain a competitive edge with expert guidance on market positioning, operational efficiency, and long-term growth strategies.",
        icon: "insights",
      },
      {
        title: "Data Analytics & Insights",
        description:
          "Leverage advanced analytics to transform raw data into actionable insights, enabling smarter business decisions.",
        icon: "search",
      },
      {
        title: "Process Optimization",
        description:
          "Enhance efficiency and reduce costs by refining workflows, eliminating bottlenecks, and implementing industry best practices.",
        icon: "hub",
      },
      {
        title: "Technology Integration",
        description:
          "Stay ahead of the curve by adopting cutting-edge technology solutions tailored to your unique business needs.",
        icon: "school",
      },
      {
        title: "Financial & Performance Analysis",
        description:
          "Improve financial health and operational effectiveness with in-depth assessments and data-backed recommendations.",
        icon: "forum",
      },
      {
        title: "Risk Management & Compliance",
        description:
          "Safeguard your business with proactive risk assessments, compliance frameworks, and mitigation strategies.",
        icon: "task_alt",
      },
    ],
  },
  testimonials: [],
};
