import type { Seo } from "@/content/types";

export const resourcesPage: {
  seo: Seo;
  hero: { title: string; description: string };
  publications: {
    title: string;
    author: string;
    image: string;
    alt: string;
  }[];
} = {
  seo: {
    title: "Scholarly Impact Consulting Co. | Resources - Curated Insights for Professionals",
    description:
      "Explore Scholarly Impact Consulting Co.'s curated selection of books and resources designed to empower professionals, entrepreneurs, and researchers with data-driven strategies and industry expertise.",
  },
  hero: {
    title: "Resources",
    description:
      "Explore practical publications for workplace readiness, quantitative research, statistics, and research design.",
  },
  publications: [
    {
      title: "Navigating the Workplace",
      author: "Dr. Blenn B. Nimer and Dr. Klemm Ryan Z. Bernabe",
      image: "/images/resources/resource-1.webp",
      alt: "Cover of Navigating the Workplace: A Guide to a Meaningful Internship Experience",
    },
    {
      title: "The Story Behind the Numbers",
      author: "Dr. Blenn B. Nimer",
      image: "/images/resources/resource-2.webp",
      alt: "Cover of The Story Behind the Numbers: A Quantitative Research Workbook",
    },
    {
      title: "Statistics with Computer Application",
      author: "Dr. Blenn B. Nimer",
      image: "/images/resources/resource-3.webp",
      alt: "Cover of Statistics with Computer Application",
    },
    {
      title: "Methods of Research",
      author: "Dr. Blenn B. Nimer",
      image: "/images/resources/resource-4.webp",
      alt: "Cover of Methods of Research",
    },
  ],
};
