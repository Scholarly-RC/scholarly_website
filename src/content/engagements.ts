import type { Seo } from "@/content/types";

export type EngagementImage = {
  src: string;
  alt: string;
};

export type Engagement = {
  id: string;
  title: string;
  summary: string;
  images: EngagementImage[];
};

export const engagementsPage: {
  seo: Seo;
  hero: { title: string; description: string; image?: string };
  engagements: Engagement[];
} = {
  seo: {
    title: "Scholarly Impact Consulting Co. | Partner with Experts to Drive Change",
    description:
      "Partner with Scholarly Impact Consulting Co. to drive meaningful change. Our team of experts delivers data-driven insights and strategic solutions to help your business navigate challenges and seize opportunities.",
  },
  hero: {
    title: "Engagements",
    description:
      "A record of the learning and leadership engagements we deliver alongside our partners.",
  },
  engagements: [
    {
      id: "executive-development-emerging-leaders",
      title: "Executive Development & Emerging Leaders Model Program",
      summary:
        "A learning engagement focused on practical leadership development and strengthening the next generation of organisational leaders.",
      images: [
        {
          src: "/images/engagements/engagement-1/eng1.webp",
          alt: "Facilitator preparing to present at the Executive Development and Emerging Leaders Model Program.",
        },
        {
          src: "/images/engagements/engagement-1/eng2.webp",
          alt: "Facilitator presenting a performance measurement session during the leadership program.",
        },
        {
          src: "/images/engagements/engagement-1/eng3.webp",
          alt: "Facilitator speaking to participants during the leadership development program.",
        },
        {
          src: "/images/engagements/engagement-1/eng4.webp",
          alt: "Facilitator leading a session on leadership principles.",
        },
        {
          src: "/images/engagements/engagement-1/eng5.webp",
          alt: "Facilitator engaging with participants during the executive development session.",
        },
        {
          src: "/images/engagements/engagement-1/f4ff2c0d-61a0-41b9-84ef-aea4ff520fad.webp",
          alt: "Facilitator delivering a presentation at the emerging leaders program.",
        },
      ],
    },
    {
      id: "leadership-seminar",
      title: "Leadership Seminar",
      summary:
        "A leadership seminar bringing professionals together to develop practical skills for leading teams and navigating workplace challenges.",
      images: [
        {
          src: "/images/engagements/engagement-2/eng1.webp",
          alt: "Facilitator leading a leadership seminar.",
        },
        {
          src: "/images/engagements/engagement-2/eng2.webp",
          alt: "Workshop participants listening to a leadership development presentation.",
        },
        {
          src: "/images/engagements/engagement-2/eng3.webp",
          alt: "Facilitator presenting a leadership development session.",
        },
        {
          src: "/images/engagements/engagement-2/eng4.webp",
          alt: "Facilitator engaging with participants during the leadership seminar.",
        },
      ],
    },
  ],
};
