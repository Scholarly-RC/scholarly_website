import type { Seo } from "@/content/types";

export const engagementsPage: {
  seo: Seo;
  hero: { title: string; description: string; image?: string };
  sectionTitle?: string;
  engagements: { client: string; summary: string; images?: string[] }[];
} = {
  seo: {
    title: "Scholarly Impact Consulting Co. | Partner with Experts to Drive Change",
    description:
      "Partner with Scholarly Impact Consulting Co. to drive meaningful change. Our team of experts delivers data-driven insights and strategic solutions to help your business navigate challenges and seize opportunities.",
  },
  hero: {
    title: "Selected engagements that reflect our approach to rigorous, practical support.",
    description:
      "The examples below are representative of the kinds of strategic, analytical, and operational work we support for clients.",
  },
  sectionTitle: "Client Engagements",
  engagements: [
    {
      client: "Institutional Planning Support",
      summary:
        "Supported leadership in clarifying priorities, structuring next-step decisions, and organizing an implementation plan across multiple workstreams.",
      images: [],
    },
    {
      client: "Program Review and Analysis",
      summary:
        "Helped a client review current operations, identify pressure points, and define practical recommendations for improvement.",
      images: [],
    },
    {
      client: "Capability and Process Development",
      summary:
        "Worked with a growing team to improve coordination, documentation, and internal execution rhythms.",
      images: [],
    },
  ],
};
